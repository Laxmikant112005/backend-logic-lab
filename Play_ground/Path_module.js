const path = require("path");
console.log(__filename);
console.log(__dirname);

const p1 = path.join("laxmi", "helo", "data.txt");
console.log(p1);

const resolve = path.resolve(p1);
const ext = path.extname(p1);
const base = path.basename(p1);
const dir = path.dirname(p1);

console.log({resolve, ext, base, dir});
