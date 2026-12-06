// Dán ID Google Sheet vào đây. ID nằm giữa /d/ và /edit trong URL bảng tính.
const SPREADSHEET_ID = "DAN_ID_GOOGLE_SHEET_VAO_DAY";
const SHEET_NAME = "RSVP";

function setupSheet() {
  if (SPREADSHEET_ID.startsWith("DAN_ID_")) throw new Error("Chưa điền SPREADSHEET_ID");
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Thời gian gửi","Họ tên","Điện thoại","Tham dự","Số người","Lời chúc"]);
    sh.setFrozenRows(1); sh.getRange(1,1,1,6).setFontWeight("bold"); sh.autoResizeColumns(1,6);
  }
}
function doGet(){return ContentService.createTextOutput("RSVP endpoint is ready");}
function doPost(e){
  try {
    const p=(e && e.parameter) ? e.parameter : {};
    if (p.website) return out({ok:true});
    const name=String(p.name||"").trim().slice(0,100);
    const attendance=String(p.attendance||"").trim();
    if(!name || !["Có tham dự","Không tham dự"].includes(attendance)) return out({ok:false,error:"Invalid input"});
    const phone=String(p.phone||"").trim().slice(0,20);
    const guests=Math.max(1,Math.min(6,Number(p.guests||1)));
    const message=String(p.message||"").trim().slice(0,500);
    const lock=LockService.getScriptLock();lock.waitLock(10000);
    try {
      const ss=SpreadsheetApp.openById(SPREADSHEET_ID);
      let sh=ss.getSheetByName(SHEET_NAME);
      if(!sh){sh=ss.insertSheet(SHEET_NAME);sh.appendRow(["Thời gian gửi","Họ tên","Điện thoại","Tham dự","Số người","Lời chúc"]);}
      sh.appendRow([new Date(),name,phone,attendance,guests,message]);
    } finally {lock.releaseLock();}
    return out({ok:true});
  } catch(err){return out({ok:false,error:String(err)});}
}
function out(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
