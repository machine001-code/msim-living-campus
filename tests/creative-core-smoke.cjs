const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const shell=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
for(const id of ['ART510','FILM510','FILM520','ART520','FILM530','ART530','ART540','ART550','ART560','ART570','ART580'])assert.ok(shell.includes(`id:'${id}'`),`${id} must exist`);
assert.match(shell,/function coreCreditsEarned\(\)/,'core progress must be calculated by credits');
assert.match(shell,/coreCredits>=coreRequired/,'graduation must use a Core credit threshold');
assert.match(shell,/Core Pool Option/,'Core pool courses must be selectable options, not individually required');
assert.doesNotMatch(shell,/family:'arts',curriculum:'core'/,'creative arts courses must not be classified as Core');
assert.match(shell,/family==='arts'\)return 'elective'/,'creative arts must count as ordinary electives');
console.log('Creative courses are ordinary electives; Core completion is credit-threshold based.');
