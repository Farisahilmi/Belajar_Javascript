import fs from "fs/promises";

await fs.writeFile("data.txt", "halo async");
const data = await fs.readFile("data.txt", "utf-8");

console.log(data);