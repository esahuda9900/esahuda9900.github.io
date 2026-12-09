// =========================================================================
// ESAHUDA WEB DATABASE (GOOGLE SHEETS BACKEND)
// Cara pasang:
// 1. Buka Google Sheet "Esahuda Web Database (Ruang 20-an & Subscriber)"
// 2. Klik menu Extensions > Apps Script
// 3. Hapus kode lama, paste seluruh kode ini, lalu klik Save
// 4. Klik Deploy > New deployment > Type: Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Copy Web App URL yang muncul, lalu tempel ke GOOGLE_SHEETS_WEBAPP_URL di app.js
// =========================================================================

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Ruang_20an');
  var rows = sheet.getDataRange().getValues();
  var messages = [];

  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1] || !r[3]) continue;
    messages.push({
      id: 'gs_' + i,
      time: String(r[0] || 'Terbaru'),
      name: String(r[1]),
      tag: String(r[2] || 'Sapaan'),
      msg: String(r[3]),
      likes: Number(r[4] || 1),
      liked: false
    });
  }

  messages.reverse();
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, messages: messages.slice(0, 30) }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');

    if (data.type === 'guestbook') {
      var sheet = ss.getSheetByName('Ruang_20an');
      sheet.appendRow([now, data.name || 'Anonim', data.tag || 'Sapaan', data.msg || '', 1, 'Website']);
    } else if (data.type === 'subscriber') {
      var subSheet = ss.getSheetByName('Subscribers');
      subSheet.appendRow([now, data.email || '', 'Website']);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
