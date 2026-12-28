import fs from"fs";
const e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",o=e.MAKEFUN_OUTPUT_DIR||"/output",n=fs.readdirSync(i)[0];
fs.writeFileSync(o+"/"+n.replace(".in",".out"),fs.readFileSync(i+"/"+n,"utf8").replace(/[a-z]/gi,(c)=>String.fromCharCode(c.charCodeAt(0)^32)));
