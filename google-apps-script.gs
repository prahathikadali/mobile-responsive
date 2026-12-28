/**
 * MISSION AIRA A27 · Google Sheets + Google Drive Registration Backend
 *
 * SETUP:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Optional: Set DRIVE_FOLDER_ID below to an existing Google Drive folder ID,
 *    or leave it empty ('') to auto-create an "AIRA A27 Registrations" folder.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into GOOGLE_SCRIPT_URL in experience.js.
 */

const SHEET_NAME = 'Registrations';
const BACKUP_SHEET_NAME = 'Registrations_Backup';
const DRIVE_FOLDER_ID = ''; // Optional: paste Drive Folder ID or leave empty to auto-create

const HEADERS = [
  'Registration ID', 'Submitted At', 'Arena', 'Team Name', 'College', 'City', 'State',
  'Contact Email', 'Squad Count', 'Reg Fee Total', 'Accom Count', 'Accom Fee Total',
  'Total Payable', 'Account Holder Name', 'Bank Name', 'Transaction Date',
  'Transaction Amount', 'UTR / Reference', 'Payment Proof URL', 'Team Drive Folder URL',
  'Lead Name', 'Lead Phone', 'Lead Aadhaar', 'Lead Food', 'Lead Accom', 'Lead Gender', 'Lead T-Shirt',
  'Lead Photo URL', 'Lead Cutout URL',
  'M2 Name', 'M2 Phone', 'M2 Aadhaar', 'M2 Food', 'M2 Accom', 'M2 Gender', 'M2 T-Shirt', 'M2 Photo URL', 'M2 Cutout URL',
  'M3 Name', 'M3 Phone', 'M3 Aadhaar', 'M3 Food', 'M3 Accom', 'M3 Gender', 'M3 T-Shirt', 'M3 Photo URL', 'M3 Cutout URL',
  'M4 Name', 'M4 Phone', 'M4 Aadhaar', 'M4 Food', 'M4 Accom', 'M4 Gender', 'M4 T-Shirt', 'M4 Photo URL', 'M4 Cutout URL',
  'Mentor Name', 'Mentor Phone', 'Mentor Email', 'Mentor College ID Image URL', 'Mentor Designation', 'Mentor Accom', 'Mentor Gender',
];

const AADHAAR_COL_INDICES = [22, 31, 40, 49]; // 0-based indices for Lead, M2, M3, M4 Aadhaar

function getOrCreateSheet_(name) {
  const targetName = name || SHEET_NAME;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(targetName);
  if (!sheet) {
    sheet = ss.insertSheet(targetName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else {
    const existingCols = sheet.getLastColumn();
    if (existingCols < HEADERS.length) {
      const missingHeaders = HEADERS.slice(existingCols);
      sheet.getRange(1, existingCols + 1, 1, missingHeaders.length)
        .setValues([missingHeaders])
        .setFontWeight('bold');
    }
  }
  return sheet;
}

function getOrCreateBackupSheet_(primarySheet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let backup = ss.getSheetByName(BACKUP_SHEET_NAME);
  if (!backup) {
    backup = getOrCreateSheet_(BACKUP_SHEET_NAME);
    const lastRow = primarySheet ? primarySheet.getLastRow() : 0;
    if (lastRow >= 2) {
      const cols = Math.min(HEADERS.length, Math.max(1, primarySheet.getLastColumn()));
      const existing = primarySheet.getRange(2, 1, lastRow - 1, cols).getValues();
      const padded = existing.map(function (r) {
        const out = [];
        for (let i = 0; i < HEADERS.length; i++) out.push(i < r.length ? r[i] : '');
        return out;
      });
      backup.getRange(2, 1, padded.length, HEADERS.length).setValues(padded);
    }
  }
  return backup;
}

/**
 * Manual / trigger-safe backup: syncs Registrations -> Registrations_Backup
 * and writes a JSON snapshot inside Google Drive ("Backups" subfolder).
 */
function backupRegistrationsNow() {
  const primary = getOrCreateSheet_(SHEET_NAME);
  const backup = getOrCreateSheet_(BACKUP_SHEET_NAME);
  const lastRow = primary.getLastRow();
  if (lastRow >= 2) {
    const cols = Math.max(primary.getLastColumn(), HEADERS.length);
    const rows = primary.getRange(2, 1, lastRow - 1, cols).getValues().map(function (r) {
      const out = [];
      for (let i = 0; i < HEADERS.length; i++) out.push(i < r.length ? r[i] : '');
      return out;
    });
    if (backup.getLastRow() > 1) {
      backup.getRange(2, 1, backup.getLastRow() - 1, HEADERS.length).clearContent();
    }
    backup.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

    const rootFolder = getRootDriveFolder_();
    const existingSub = rootFolder.getFoldersByName('Backups');
    const backupFolder = existingSub.hasNext() ? existingSub.next() : rootFolder.createFolder('Backups');
    const stamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd_HH-mm-ss');
    backupFolder.createFile(
      'registrations-backup-' + stamp + '.json',
      JSON.stringify({ exported_at_ist: stamp, headers: HEADERS, rows: rows }, null, 2),
      'application/json'
    );
  }
}

/**
 * Run ONCE manually from Apps Script Editor (Run -> fixAndAlignRegistrationsSheet)
 * to upgrade older 52-column rows/headers to the 61-column schema without losing any data.
 * Automatically saves a backup to Registrations_Backup + Drive before migrating.
 * Safe to re-run (idempotent).
 */
function fixAndAlignRegistrationsSheet() {
  backupRegistrationsNow();
  const sheet = getOrCreateSheet_(SHEET_NAME);
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const numCols = Math.max(sheet.getLastColumn(), HEADERS.length);
    const values = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();
    const isUrl = function (v) { return /^https?:\/\//i.test(String(v || '').trim()); };
    const TSHIRTS = { S: 1, M: 1, L: 1, XL: 1, XXL: 1 };

    const aligned = values.map(function (r) {
      const looksLikeNewRow =
        !!TSHIRTS[String(r[26] || '').trim().toUpperCase()] ||
        !!TSHIRTS[String(r[35] || '').trim().toUpperCase()] ||
        !!TSHIRTS[String(r[44] || '').trim().toUpperCase()] ||
        isUrl(r[28]) || isUrl(r[37]) || isUrl(r[46]) || isUrl(r[55]);

      if (looksLikeNewRow) {
        const out = [];
        for (let i = 0; i < HEADERS.length; i++) {
          out.push(i < r.length ? r[i] : '');
        }
        return out;
      }

      // Migrate legacy 52-column row (Lead/M2/M3/M4 without T-Shirt) -> HEADERS.length (63)
      const out = r.slice(0, 26);
      out.push('', r[26] || '', r[27] || ''); // Lead T-Shirt, Photo, Cutout
      out.push.apply(out, r.slice(28, 34));
      out.push('', r[34] || '', r[35] || ''); // M2 T-Shirt, Photo, Cutout
      out.push.apply(out, r.slice(36, 42));
      out.push('', r[42] || '', r[43] || ''); // M3 T-Shirt, Photo, Cutout
      out.push.apply(out, r.slice(44, 50));
      out.push('', r[50] || '', r[51] || ''); // M4 T-Shirt, Photo, Cutout
      while (out.length < HEADERS.length) out.push(''); // Mentor cols (Name..Gender)
      return out;
    });

    sheet.getRange(2, 1, aligned.length, HEADERS.length).setValues(aligned);
  }
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
}

function getRootDriveFolder_() {
  if (DRIVE_FOLDER_ID) {
    return DriveApp.getFolderById(DRIVE_FOLDER_ID);
  }
  const existing = DriveApp.getFoldersByName('AIRA A27 Registrations');
  return existing.hasNext() ? existing.next() : DriveApp.createFolder('AIRA A27 Registrations');
}

function cleanAadhaarDigits_(val) {
  return String(val || '').replace(/\D/g, '').slice(0, 12);
}

function collectUsedAadhaars_(sheet) {
  const used = {};
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return used;
  const readCols = Math.min(HEADERS.length, Math.max(50, sheet.getLastColumn()));
  const rows = sheet.getRange(2, 1, lastRow - 1, readCols).getValues();
  rows.forEach(row => {
    AADHAAR_COL_INDICES.forEach(colIdx => {
      const d = cleanAadhaarDigits_(row[colIdx]);
      if (d.length === 12) used[d] = true;
    });
  });
  return used;
}

function saveDataUrlToFolder_(folder, dataUrl, baseName) {
  if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.indexOf('data:') !== 0) return '';
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return '';
  const mimeType = match[1];
  const ext = mimeType.indexOf('png') >= 0 ? 'png' : 'jpg';
  const bytes = Utilities.base64Decode(match[2]);
  const blob = Utilities.newBlob(bytes, mimeType, baseName + '.' + ext);
  const file = folder.createFile(blob);
  return file.getUrl();
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  const sheet = getOrCreateSheet_();

  if (params.action === 'checkAadhaar') {
    const rawList = String(params.list || '').split(',').map(cleanAadhaarDigits_).filter(Boolean);
    const used = collectUsedAadhaars_(sheet);
    const duplicates = rawList.filter(a => !!used[a]);
    return jsonOut_({ ok: true, duplicates: duplicates });
  }

  if (params.verify) {
    const targetId = String(params.verify).trim().toUpperCase();
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const readCols = Math.min(HEADERS.length, Math.max(51, sheet.getLastColumn()));
      const rows = sheet.getRange(2, 1, lastRow - 1, readCols).getValues();
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if (String(r[0] || '').trim().toUpperCase() === targetId) {
          const names = [r[20], r[29], r[38], r[47]].filter(Boolean);
          const foods = [r[23], r[32], r[41], r[50]].filter(Boolean);
          const veg = foods.filter(x => x === 'veg').length;
          const nonVeg = foods.filter(x => x === 'non-veg').length;
          return jsonOut_({
            ok: true,
            found: true,
            record: {
              registration_id: r[0],
              category_name: r[2],
              team_name: r[3],
              college: r[4],
              city: r[5],
              fee: r[12],
              pay_utr: r[17],
              squad_names: names,
              food_summary: veg + ' Veg · ' + nonVeg + ' Non-Veg',
            },
          });
        }
      }
    }
    return jsonOut_({ ok: true, found: false });
  }

  return jsonOut_({ ok: true, service: 'AIRA A27 Registrations API' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const sheet = getOrCreateSheet_();
    const used = collectUsedAadhaars_(sheet);

    const incomingMembers = Array.isArray(payload.members) ? payload.members.slice(0, 3) : [];
    const incomingAadhaars = [cleanAadhaarDigits_(payload.lead_aadhaar)]
      .concat(incomingMembers.map(m => cleanAadhaarDigits_(m.aadhaar)))
      .filter(a => a.length === 12);

    const seenInReq = {};
    const duplicateAadhaars = [];
    incomingAadhaars.forEach(a => {
      if (used[a] || seenInReq[a]) {
        if (duplicateAadhaars.indexOf(a) === -1) duplicateAadhaars.push(a);
      }
      seenInReq[a] = true;
    });

    if (duplicateAadhaars.length > 0) {
      return jsonOut_({
        ok: false,
        error: 'Aadhaar number already registered with another team',
        duplicateAadhaars: duplicateAadhaars,
      });
    }

    const regId = String(payload.registration_id || ('A27-' + Math.floor(1000 + Math.random() * 8999)));
    const safeTeam = String(payload.team_name || 'Squad').replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'Squad';
    const rootFolder = getRootDriveFolder_();
    const teamFolder = rootFolder.createFolder(regId + ' - ' + safeTeam);

    const proofUrl = saveDataUrlToFolder_(teamFolder, payload.pay_proof, 'Payment-Proof');
    const mentorIdUrl = saveDataUrlToFolder_(teamFolder, payload.mentor_college_id_proof, 'Mentor-College-ID');
    const leadPhotoUrl = saveDataUrlToFolder_(teamFolder, payload.lead_photo, 'M1-Lead-Photo');
    const leadCutoutUrl = saveDataUrlToFolder_(teamFolder, payload.lead_photo_cutout, 'M1-Lead-Cutout');

    const submittedAtIst = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm:ss a') + ' IST';

    const row = [
      regId,
      submittedAtIst,
      payload.category_name || payload.category || '',
      payload.team_name || '',
      payload.college || '',
      payload.city || '',
      payload.state || '',
      payload.contact_email || '',
      1 + incomingMembers.length,
      Number(payload.reg_fee_total || 0),
      Number(payload.accom_count || 0),
      Number(payload.accom_fee_total || 0),
      Number(payload.fee || 0),
      payload.pay_account_holder || '',
      payload.pay_bank_name || '',
      payload.pay_tx_date || '',
      Number(payload.pay_tx_amount || 0),
      payload.pay_utr || '',
      proofUrl,
      teamFolder.getUrl(),
      payload.lead_name || '',
      String(payload.lead_phone || '').replace(/\D/g, '').slice(0, 10),
      cleanAadhaarDigits_(payload.lead_aadhaar),
      payload.lead_food || '',
      payload.lead_accommodation || '',
      payload.lead_gender || '',
      payload.lead_tshirt || '',
      leadPhotoUrl,
      leadCutoutUrl,
    ];

    for (let i = 0; i < 3; i++) {
      const m = incomingMembers[i];
      if (m) {
        const tag = 'M' + (i + 2);
        const mPhotoUrl = saveDataUrlToFolder_(teamFolder, m.photo, tag + '-Photo');
        const mCutoutUrl = saveDataUrlToFolder_(teamFolder, m.photo_cutout, tag + '-Cutout');
        row.push(
          m.name || '',
          String(m.contact || '').replace(/\D/g, '').slice(0, 10),
          cleanAadhaarDigits_(m.aadhaar),
          m.food || '',
          m.accommodation || '',
          m.gender || '',
          m.tshirt || '',
          mPhotoUrl,
          mCutoutUrl
        );
      } else {
        row.push('', '', '', '', '', '', '', '', '');
      }
    }

    row.push(
      payload.mentor_name || '',
      String(payload.mentor_phone || '').replace(/\D/g, '').slice(0, 10),
      payload.mentor_email || '',
      mentorIdUrl,
      payload.mentor_designation || '',
      payload.mentor_accommodation || '',
      payload.mentor_gender || ''
    );

    sheet.appendRow(row);
    try {
      const backupExisted = Boolean(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BACKUP_SHEET_NAME));
      const backupSheet = getOrCreateBackupSheet_(sheet);
      if (backupExisted) {
        backupSheet.appendRow(row);
      }
    } catch (_) { }
    return jsonOut_({
      ok: true,
      registration_id: regId,
      team_folder_url: teamFolder.getUrl(),
      payment_proof_url: proofUrl,
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}
