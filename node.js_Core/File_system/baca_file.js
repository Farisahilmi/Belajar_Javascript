import fs from "fs";

const data = fs.readFileSync("halo.txt", "utf-8");
console.log(data);