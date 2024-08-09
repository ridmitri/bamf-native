const fs = require("fs");
const data_00 = require("./changes_00.json");
const data_01 = require("./changes_01.json");

const changedIds = data_01.map((item) => item.id);

let result = [];

data_00.forEach((entry) => {
  if (changedIds.includes(entry.id)) {
    result.push(data_01.find((item) => item.id === entry.id));
  } else {
    result.push(entry);
  }
});

fs.writeFileSync("result.json", JSON.stringify(result, null, 2));
