import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {planPickupHeight as plan} from './assets/pickup-height.js';
const base={pickupType:'Single-coil',bassGap:'2.50',trebleGap:'2.00',unit:'mm',symptom:'Bass side too loud'};
const run=change=>plan({...base,...change});
const text=r=>[r.title,r.status,...r.checks,...r.steps,...r.facts.flat()].join('\n');
let count=0;
const eq=(a,b)=>{assert.equal(a,b);count++};
const match=(a,b)=>{assert.match(a,b);count++};
const no=(a,b)=>{assert.doesNotMatch(a,b);count++};
const a=run();
eq(a.bassMm,2.5);eq(a.trebleMm,2);eq(a.contact,false);
match(text(a),/2\.50 mm/);match(text(a),/2\.00 mm/);
match(text(a),/Staggered poles/);
match(text(run({pickupType:'Humbucker'})),/Individual screw poles/);
match(text(run({pickupType:'Bass pickup'})),/String gauge and vibration travel/);
for(const pickupType of ['Other','Unknown']){
  const r=run({pickupType});
  eq(r.status,'baseline only');match(text(r),/Identify the exact model/);
  no(r.steps.join(' '),/try a small reversible increase/);
}
match(text(a),/Compare the bass-side notes/);
match(text(run({symptom:'Treble side too loud'})),/Compare the treble-side notes/);
match(text(run({symptom:'Stratitis/warble'})),/Possible magnetic pull/);
for(const [symptom,title] of [['Balanced','Keep the baseline'],['Unknown','Establish a listening baseline']]){
  const r=run({symptom});eq(r.title,title);no(r.steps.join(' '),/try a small reversible increase/);
}
const i=run({unit:'in',bassGap:'0.078',trebleGap:'0.0625'});
eq(Math.abs(i.bassMm-1.9812)<1e-12,true);eq(Math.abs(i.trebleMm-1.5875)<1e-12,true);
match(text(i),/0\.078 in — 1\.98 mm/);match(text(i),/0\.0625 in — 1\.59 mm/);
const small=run({bassGap:'0.0005'});eq(small.contact,false);match(text(small),/<0\.01 mm/);
for(const change of [{bassGap:'0'},{trebleGap:'0'},{bassGap:'0',trebleGap:'0'},{unit:'in',bassGap:'0'},{pickupType:'Unknown',symptom:'Balanced',trebleGap:'0'}]){
  const r=run(change);eq(r.contact,true);eq(r.status,'stop and verify');
  match(text(r),/Do not play-test/);no(r.steps.join(' '),/try a small reversible increase/);
}
match(text(run({bassGap:'0'})),/on the bass side/);
match(text(run({trebleGap:'0'})),/on the treble side/);
match(text(run({bassGap:'0',trebleGap:'0'})),/on both sides/);
for(const change of [{bassGap:''},{trebleGap:' '},{bassGap:'-1'},{trebleGap:'NaN'},{bassGap:'Infinity'},{unit:'in',bassGap:'1e308'},{unit:'cm'},{pickupType:'Magic'},{symptom:'Magic'}]){
  assert.throws(()=>run(change),RangeError);count++;
}
const html=await readFile('site/tools/pickup-height-planner.html','utf8');
for(const key of ['pickupType','symptom'])match(html,new RegExp(`<select name="${key}"><option>Unknown</option>`));
for(const key of ['bassGap','trebleGap'])match(html,new RegExp(`<input name="${key}"[^>]*step="any"`));
const control=await readFile('site/tools/neck-relief-measurement.html','utf8');
match(control,/<input name="relief"[^>]*step="any"/);
console.log(`PASS: ${count} pickup-height input and clearance assertions`);
