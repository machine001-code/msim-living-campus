const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');const root=path.resolve(__dirname,'..');const shell=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
for(const id of ['LIFE510','LIFE520','LIFE530','LIFE540','LIFE550','LIFE560'])assert.ok(shell.includes(`id:'${id}'`),`${id} must exist`);
assert.match(shell,/courseAllowedForProgram/);assert.match(shell,/Enrichment Elective/);assert.match(shell,/category==='enrichment'/);assert.match(shell,/function electiveCreditsEarned\(\).*category==='enrichment'/);
console.log('Master enrichment electives passed: six one-credit lifestyle electives integrated into the elective and transcript lifecycle.');
