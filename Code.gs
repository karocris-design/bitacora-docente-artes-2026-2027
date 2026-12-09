const GROUPS = ['1° A','1° B','1° C','1° D','1° E','1° F','2° A','2° B','2° C','2° D'];

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const records = [];
  GROUPS.forEach(group => {
    const sh = ss.getSheetByName(group);
    if (!sh) return;
    const lastRow = sh.getLastRow();
    if (lastRow < 6) return;
    const values = sh.getRange(6, 1, lastRow - 5, 7).getValues();
    values.forEach((row, idx) => {
      if (!row[0] && !row[1] && !row[2]) return;
      const fecha = row[0] instanceof Date
        ? Utilities.formatDate(row[0], ss.getSpreadsheetTimeZone(),
            Utilities.formatDate(row[0], ss.getSpreadsheetTimeZone(), 'HH:mm') === '00:00' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm')
        : String(row[0] || '');
      records.push({
        id: group + '_r' + (idx + 6),
        rowNumber: idx + 6,
        group: group,
        fecha: fecha,
        alumno: String(row[1] || ''),
        tipo: String(row[2] || ''),
        situacion: String(row[3] || ''),
        descripcion: String(row[4] || ''),
        accion: String(row[5] || ''),
        estatus: String(row[6] || 'Pendiente')
      });
    });
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, records }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(data.group);
  if (!sh) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Grupo no encontrado' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  if (data.action === 'updateStatus' && data.rowNumber) {
    sh.getRange(data.rowNumber, 7).setValue(data.estatus);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  if (data.action === 'delete' && data.rowNumber && data.rowNumber >= 6) {
    sh.deleteRow(data.rowNumber);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const nextRow = Math.max(sh.getLastRow() + 1, 6);
  sh.getRange(nextRow, 1, 1, 7).setValues([[
    data.fecha,
    data.alumno,
    data.tipo,
    data.situacion,
    data.descripcion,
    data.accion,
    data.estatus
  ]]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, rowNumber: nextRow }))
    .setMimeType(ContentService.MimeType.JSON);
}
