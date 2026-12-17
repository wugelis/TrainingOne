/**
 * 自評表匿名統計：接收網頁送來的結果，寫入綁定的 Google 試算表（第一個工作表）。
 * 只記錄表單種類、分數與各題答案，不記錄任何個人資料或 IP。
 *
 * 部署：試算表 > 擴充功能 > Apps Script，貼上本檔後
 * 先執行一次 testWrite 並按「允許」授權，
 * 再 部署 > 新增部署作業 > 類型「網頁應用程式」
 *   執行身分：我　／　誰可以存取：所有人
 */
var FORMS = { legacy: 1, ai: 1 };

function doPost(e) {
  try {
    // 觸發雲端硬碟授權（此帳號需要這個較高層級的授權，寫入試算表才會成功）
    DriveApp.getRootFolder().getName();

    var d = JSON.parse(e.postData.contents);
    if (!FORMS[d.form] || typeof d.total !== 'number' || !Array.isArray(d.answers) || d.answers.length !== 20) {
      return out('invalid');
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      var head = ['時間', '表單', '總分', '等級', '面向1', '面向2', '面向3', '面向4', '面向5'];
      for (var i = 1; i <= 20; i++) head.push('Q' + i);
      sheet.appendRow(head);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), d.form, d.total, String(d.band).slice(0, 20)]
      .concat(d.sections.slice(0, 5), d.answers));
    return out('ok');
  } catch (err) {
    Logger.log('錯誤：' + err);
    return out('error');
  }
}

function out(s) { return ContentService.createTextOutput(s); }

// 在編輯器手動執行，用來授權並確認能寫入（會寫入一列「測試資料」）
function testWrite() {
  var r = doPost({ postData: { contents: JSON.stringify({
    form: 'legacy', total: 20, band: '測試資料',
    sections: [4, 4, 4, 4, 4],
    answers: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
  }) } });
  Logger.log(r.getContent());
}
