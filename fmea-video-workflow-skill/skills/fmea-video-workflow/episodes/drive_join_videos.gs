// يجمع أجزاء الفيديو (‎.part01of06‎ ...) في ملف واحد داخل مجلد «هندسة الوقاية» فقط.
const ROOT = '1n3cuiDRpKz0pSDFjiPsqTfvllPNfMPD7';

// شغّل هذه الدالة مرة واحدة فقط
function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('joinVideos').timeBased().everyMinutes(10).create();
  joinVideos();
}

function joinVideos() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const folders = DriveApp.getFolderById(ROOT).getFolders();
    while (folders.hasNext()) joinFolder(folders.next());
  } finally { lock.releaseLock(); }
}

function joinFolder(folder) {
  const groups = {}, files = folder.getFiles();
  while (files.hasNext()) {
    const f = files.next(), m = f.getName().match(/^(.+\.mp4)\.part(\d+)of(\d+)$/);
    if (!m) continue;
    const g = groups[m[1]] = groups[m[1]] || { total: Number(m[3]), parts: {} };
    g.parts[Number(m[2])] = f;
  }
  Object.keys(groups).forEach(name => {
    const g = groups[name], list = [];
    for (let i = 1; i <= g.total; i++) { if (!g.parts[i]) return; list.push(g.parts[i]); }
    if (folder.getFilesByName(name).hasNext()) return;
    const size = list.reduce((s, f) => s + f.getSize(), 0);
    const id = upload(folder.getId(), name, list, size);
    if (DriveApp.getFileById(id).getSize() !== size) throw new Error('الحجم غير مطابق: ' + name);
    list.forEach(f => f.setTrashed(true));
    console.log('تم: ' + name + ' ' + size);
  });
}

function upload(parentId, name, list, size) {
  const auth = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
  const start = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
    method: 'post', contentType: 'application/json; charset=UTF-8',
    headers: Object.assign({ 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(size) }, auth),
    payload: JSON.stringify({ name: name, parents: [parentId], mimeType: 'video/mp4' })
  });
  const h = start.getHeaders(), url = h.Location || h.location;
  let from = 0, last = null;
  list.forEach((f, i) => {
    const bytes = f.getBlob().getBytes(), to = from + bytes.length - 1;
    last = UrlFetchApp.fetch(url, {
      method: 'put', contentType: 'video/mp4', payload: bytes, followRedirects: false, muteHttpExceptions: true,
      headers: { 'Content-Range': 'bytes ' + from + '-' + to + '/' + size }
    });
    const code = last.getResponseCode(), ok = i < list.length - 1 ? code === 308 : code === 200 || code === 201;
    if (!ok) throw new Error('خطأ في الرفع ' + code + ': ' + last.getContentText().slice(0, 200));
    from = to + 1;
  });
  return JSON.parse(last.getContentText()).id;
}
