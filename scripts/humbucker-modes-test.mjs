import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {planHumbuckerModes as plan} from './assets/humbucker-modes.js';

const base={
  conductorCount:'4-conductor plus shield',humbuckerType:'Standard humbucker',availableSwitch:'Push-pull DPDT',
  desiredOutput:'Moderate',desiredClarity:'Bright/clear',noisePriority:'Preferred',dropTolerance:'Moderate',existingWiring:'Stock / documented',
};
const run=change=>plan({...base,...change});
let assertions=0;
const equal=(a,b)=>{assert.equal(a,b);assertions++};
const matches=(a,b)=>{assert.match(a,b);assertions++};
const result=run();
equal(result.parallel.state,'candidate');equal(result.split.state,'candidate');
equal(result.title,'Compare parallel with the series reference');
matches(result.checks.join(' '),/one alternate mode/);
equal(run({noisePriority:'Required'}).split.state,'excluded');
equal(run({noisePriority:'Required'}).parallel.state,'candidate');
equal(run({noisePriority:'Required'}).title,result.title);
equal(run({desiredOutput:'Maximum'}).title,'Keep series as the comparison reference');
equal(run({dropTolerance:'Low'}).title,'Keep series as the comparison reference');
equal(run({desiredClarity:'Warm/full'}).title,'Keep series as the comparison reference');
equal(run({desiredClarity:'Balanced',noisePriority:'Not critical',dropTolerance:'High'}).title,'Compare a coil split with the series reference');
equal(run({desiredClarity:'Balanced',desiredOutput:'Lower / cleaner'}).title,result.title);
equal(run({availableSwitch:'SPDT'}).parallel.state,'blocked');
equal(run({availableSwitch:'SPDT'}).split.state,'candidate');
equal(run({availableSwitch:'DPDT mini-toggle'}).parallel.state,'candidate');
equal(run({availableSwitch:'None'}).parallel.state,'blocked');
equal(run({availableSwitch:'None'}).split.state,'blocked');
equal(run({conductorCount:'2-conductor'}).parallel.state,'blocked');
equal(run({conductorCount:'2-conductor'}).split.state,'blocked');
equal(run({conductorCount:'3-conductor',availableSwitch:'SPDT'}).split.state,'verify');
equal(run({conductorCount:'3-conductor'}).parallel.state,'blocked');
equal(run({conductorCount:'3-conductor',noisePriority:'Required'}).split.state,'excluded');
for(const change of [
  {availableSwitch:'Unknown'}, {availableSwitch:'On-on-on DPDT'}, {conductorCount:'Unknown'},
  {humbuckerType:'Rail / blade'}, {humbuckerType:'Stacked/noiseless'}, {humbuckerType:'Unknown'}, {existingWiring:'Unknown'},
]){
  const r=run(change);
  equal(r.parallel.state,'verify');equal(r.split.state,'verify');equal(r.title,'Verify model and wiring before shortlisting');
}
matches(run({availableSwitch:'On-on-on DPDT'}).checks.join(' '),/center contact pattern/);
matches(run({existingWiring:'Modified / documented'}).steps.join(' '),/modified circuit record/);
matches(run({existingWiring:'Unknown'}).steps.join(' '),/Do not assume a factory circuit/);
for(const [key,value] of Object.entries(base)){
  const { [key]: omitted,...rest}=base;
  assert.throws(()=>plan(rest),RangeError);assertions++;
  assert.throws(()=>run({[key]:value+' (invented)'}),RangeError);assertions++;
}
const html=await readFile('site/tools/series-parallel-coil-split-selector.html','utf8');
for(const key of ['conductorCount','humbuckerType','availableSwitch','existingWiring']){
  matches(html,new RegExp(`<select name="${key}"><option>Unknown</option>`));
}
const control=await readFile('site/tools/pickup-wiring-selector.html','utf8');
matches(control,/<select name="conductorCount"><option>2-conductor<\/option>/);
console.log(`PASS: ${assertions} humbucker mode assertions`);
