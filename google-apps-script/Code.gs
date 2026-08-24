const SPREADSHEET_ID = '15PIdq_OUKQHGTJvrdQ38eJjLM0jo34yA5pj1u1trjZs';
const SHEET_ID = 0;
const TOKEN_PROPERTY = 'ARGOS_WEBHOOK_TOKEN';
const HEADERS = [
  'Fecha de registro',
  'ID del lead',
  'Nombre',
  'Apellido',
  'Email',
  'Celular',
  'Cargo',
  'Empresa',
  'País',
  'Origen',
];

function doGet() {
  return jsonResponse({ ok: true, service: 'ARGOS Leads' });
}

function doPost(e) {
  let lock;
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const expectedToken = PropertiesService.getScriptProperties().getProperty(TOKEN_PROPERTY);
    if (!expectedToken || payload.token !== expectedToken) {
      return jsonResponse({ ok: false, error: 'Unauthorized' });
    }

    const required = ['leadId', 'receivedAt', 'firstName', 'lastName', 'email', 'phone', 'role', 'company', 'country'];
    if (required.some((field) => !String(payload[field] || '').trim())) {
      return jsonResponse({ ok: false, error: 'Missing required fields' });
    }

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetById(SHEET_ID);
    if (!sheet) throw new Error('No se encontró la pestaña gid=0.');

    lock = LockService.getScriptLock();
    lock.waitLock(10000);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#12245c').setFontColor('#ffffff');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      safeCell(payload.receivedAt),
      safeCell(payload.leadId),
      safeCell(payload.firstName),
      safeCell(payload.lastName),
      safeCell(payload.email),
      safeCell(payload.phone),
      safeCell(payload.role),
      safeCell(payload.company),
      safeCell(payload.country),
      safeCell(payload.source || 'ARGOS Landing'),
    ]);
    SpreadsheetApp.flush();

    return jsonResponse({ ok: true, leadId: payload.leadId });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function safeCell(value) {
  const text = String(value == null ? '' : value).trim().slice(0, 500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
