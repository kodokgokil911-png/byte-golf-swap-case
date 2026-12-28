y=require("fs");m=y.readdirSync("/input/")[0];
y.writeFileSync("/output/"+m.replace(/in$/,"out"),(""+y.readFileSync("/input/"+m)).replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt()^32)))
