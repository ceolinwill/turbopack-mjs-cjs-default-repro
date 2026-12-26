import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/index.html", "utf8");
console.log(`${process.argv[2]}: ${html.match(/color is (\w+)/)[1]}`);
