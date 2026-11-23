import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const source=(await readFile(new URL('./assets/app.js',import.meta.url),'utf8')).replace(/^import .*$/gm,'');
const context=vm.createContext({document:{querySelector:()=>null}});
new vm.Script(source+"\nthis.renderRelief=logic['neck-relief-measurement'];").runInContext(context);
const base={relief:'0.20',unit:'mm',instrument:'Not recorded',buzzWhere:'Not recorded'};
const render=changes=>context.renderRelief(new Map(Object.entries({...base,...changes})));
let count=0;
const matches=(value,regex)=>{assert.match(value,regex);count++};
const excludes=(value,regex)=>{assert.doesNotMatch(value,regex);count++};
const defaultTicket=render({});
matches(defaultTicket,/Recorded gap: 0\.20 mm/);
matches(defaultTicket,/Converted relief: 0\.200 mm \/ 0\.0079 in\./);
matches(defaultTicket,/Instrument not recorded/);
matches(defaultTicket,/Buzz location not recorded/);
matches(defaultTicket,/not a diagnosis or an instruction to turn the truss rod/);
matches(defaultTicket,/data-copy.*data-print/);
matches(defaultTicket,/class="record-url">Tool URL: https:\/\/guitarsetuplab\.com\/tools\/neck-relief-measurement\.html/);

for(const [instrument,hint] of [
 ['Electric guitar',/Electric-guitar context/],
 ['Acoustic guitar',/Acoustic-guitar context/],
 ['Bass',/Bass context/],
]){
 const output=render({instrument});matches(output,hint);matches(output,/Buzz location not recorded/);
}
for(const [buzzWhere,hint] of [
 ['Open string',/Open-string check/],
 ['Frets 1–4',/Low-fret check/],
 ['Frets 5–12',/Mid-neck check/],
 ['Above fret 12',/Upper-fret check/],
 ['Across neck',/Across-neck check/],
]){
 const output=render({buzzWhere});matches(output,hint);matches(output,/Instrument not recorded/);
}
const inches=render({relief:'0.0079',unit:'in',instrument:'Bass',buzzWhere:'Above fret 12'});
matches(inches,/Recorded gap: 0\.0079 in/);
matches(inches,/Converted relief: 0\.201 mm \/ 0\.0079 in\./);
matches(inches,/Upper-fret check.*Bass context/);
matches(inches,/Instrument: Bass\. Buzz location: Above fret 12\./);
matches(render({relief:'0'}),/very small recorded relief.*0\.000 mm/);
matches(render({relief:'0.08'}),/measurable recorded relief/);
matches(render({relief:'0.50'}),/measurable recorded relief/);
matches(render({relief:'0.501'}),/large recorded relief/);
for(const input of [{relief:''},{relief:'-0.01'},{relief:'NaN'},{relief:'Infinity'},{relief:'2.001'},{relief:'0.081',unit:'in'},{unit:'cm'}]){
 const output=render(input);matches(output,/Check relief measurement/);excludes(output,/Converted relief|data-copy|data-print/);
}
const unknown=render({instrument:'<unknown>',buzzWhere:'<unknown>'});
matches(unknown,/Instrument not recorded/);matches(unknown,/Buzz location not recorded/);excludes(unknown,/<unknown>/);

const html=await readFile(new URL('../site/tools/neck-relief-measurement.html',import.meta.url),'utf8');
matches(html,/<select name="instrument"><option>Not recorded<\/option><option>Electric guitar/);
matches(html,/<select name="buzzWhere"><option>Not recorded<\/option><option>Open string/);
matches(html,/<input name="relief" type="number" [^>]*step="any"/);
const control=await readFile(new URL('../site/tools/fret-buzz-diagnostic.html',import.meta.url),'utf8');
matches(control,/<select name="instrument"><option>Electric guitar/);
matches(control,/<select name="buzzWhere"><option>Open string/);
matches(control,/<input name="relief" type="number" [^>]*step="0\.01"/);
console.log(`Neck relief input contract PASS: ${count} assertions.`);
