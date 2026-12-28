import*as f from"fs"
let n=f.readdirSync("/input")[0];
f.writeFileSync("/output/"+n.replace(".in",".out"),f.readFileSync("/input/"+n,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
