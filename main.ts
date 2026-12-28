x=require("fs");v=x.readdirSync("/input")[0];
x.writeFileSync("/output/"+v.replace(/in$/,"out"),(""+x.readFileSync("/input/"+v)).replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt()^32)))
