import fs from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
fs.writeFileSync(output + "/" + name.replace(".in", ".out"), fs.readFileSync(input + "/" + name, "utf8").replace(/[a-z]/gi, (letter) => String.fromCharCode(letter.charCodeAt(0) ^ 32)));
