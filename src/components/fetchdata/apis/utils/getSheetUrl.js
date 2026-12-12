export default function getSheetUrl(ghinNumber, data) {
  let propertyArray;
  let propertyIndex;
  let sheetUrl;
  try {
    propertyArray = data.sheets;
    propertyIndex = propertyArray.findIndex(
      (x) => x.properties.title === ghinNumber
      );
  } catch (err) {
    console.log(err);
  }
const SHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_ID;
const bareUrl = "https://docs.google.com/spreadsheets/d/" + SHEET_ID;
  console.log("bareUrl: ", bareUrl);
console.log("SHEET_ID: ", SHEET_ID);
  if (propertyIndex > -1) {
    let sheetGid = propertyArray[propertyIndex].properties.sheetId;
    sheetUrl = bareUrl + '/edit#gid=' + sheetGid;
  } else {
    sheetUrl = bareUrl;
  }
    return sheetUrl;
}
