const typeNotes={
  'Single-coil':'Staggered poles can affect individual string response. Do not move fixed rod magnets; check the maker’s instructions for the whole pickup.',
  Humbucker:'Individual screw poles and whole-pickup height serve different purposes where both are adjustable. Verify the maker’s method before changing either.',
  'Bass pickup':'String gauge and vibration travel matter. Verify the prescribed pickup datum and adequate clearance for the actual bass strings.',
  Other:'Identify the exact model, measuring datum and mounting method before any adjustment. This category does not establish a usable height specification.',
  Unknown:'Identify the exact model, measuring datum and mounting method before any adjustment. An unidentified pickup is a baseline-only case.',
};
const concerns=['Balanced','Bass side too loud','Treble side too loud','Stratitis/warble','Unknown'];

function parseGap(value){
  const text=String(value??'').trim(),number=Number(text);
  if(!text||!Number.isFinite(number)||number<0)throw new RangeError('Enter two finite non-negative gaps.');
  return {text,number};
}
function displayMm(value){
  if(value>0&&value<0.01)return '<0.01 mm';
  return value.toFixed(2)+' mm';
}
export function planPickupHeight(input){
  const {pickupType,unit,symptom}=input;
  if(!Object.hasOwn(typeNotes,pickupType)||!['mm','in'].includes(unit)||!concerns.includes(symptom))throw new RangeError('Choose a listed pickup type, unit and balance concern.');
  const bass=parseGap(input.bassGap),treble=parseGap(input.trebleGap);
  const b=bass.number*(unit==='in'?25.4:1),t=treble.number*(unit==='in'?25.4:1);
  if(!Number.isFinite(b)||!Number.isFinite(t))throw new RangeError('The converted gaps must be finite.');
  const gapLabel=(x,mm)=>x.text+' '+unit+(unit==='in'||(mm>0&&mm<0.01)?' — '+displayMm(mm):'');
  const facts=[['Pickup type',pickupType],['Bass gap',gapLabel(bass,b)],['Treble gap',gapLabel(treble,t)],['Concern',symptom]];
  const typeNote=typeNotes[pickupType],unknownType=pickupType==='Other'||pickupType==='Unknown';
  if(b===0||t===0){
    const noGap=b===0&&t===0?'both sides':b===0?'the bass side':'the treble side';
    return {
      title:'Clearance stop — no gap recorded',status:'stop and verify',facts,bassMm:b,trebleMm:t,contact:true,
      checks:[`No positive gap is recorded on ${noGap}. Do not play-test or raise the pickup while contact is present or clearance is uncertain.`,typeNote],
      steps:['Recheck both readings with the correct measuring surface and the last fret held, without pressing the pickup into the string.','If contact persists, identify the model and have safe clearance restored before any listening test. Stop for binding mounts, stripped screws or uncertain adjustment.'],
    };
  }
  const checks=[typeNote,'The recorded gaps are a static baseline, not proof of clearance during playing. Confirm that the strings do not touch the pickup through their actual movement. Use model-specific guidance; equal gaps are not a volume target.'];
  const steps=['Record the tuning, pickup position, measuring surface and starting gaps. Confirm clearance with the instrument unplugged before any listening test.'];
  let title='Establish a listening baseline';
  if(symptom==='Balanced'){
    title='Keep the baseline';
    checks.push('If the current sound is balanced and clearance is confirmed, no height change is needed.');
    steps.push('Retain the current setting and repeat the same measurement after any future setup or string change.');
  }else if(symptom==='Unknown'){
    checks.push('No specific balance problem was entered. Establish a clean comparison at a consistent picking force before considering an adjustment.');
    steps.push('Record the concern rather than changing height without a baseline.');
  }else{
    title='Pickup balance listening plan';
    if(symptom==='Bass side too loud'||symptom==='Treble side too loud'){
      const side=symptom==='Bass side too loud'?'bass':'treble';
      checks.push(`Compare the ${side}-side notes at the same clean amplifier settings and a consistent picking force. A smaller gap does not by itself establish the cause of a volume difference.`);
      if(!unknownType)steps.push(`If the ${side}-side excess is repeatable, clearance is confirmed and the maker documents the height adjustment, try a small reversible increase in that side’s gap.`);
    }else{
      checks.push('Possible magnetic pull: warble or reduced sustain can also come from strings, frets or other setup conditions. Do not infer an intonation fault from this reading.');
      if(!unknownType)steps.push('If clearance is confirmed and the model supports height adjustment, try a small reversible increase in clearance and compare the same notes.');
    }
    if(unknownType)steps.push('Do not change the mounting or poles until the exact model and adjustment method are known.');
    else steps.push('Retune, measure both gaps and repeat at the same amplifier settings and picking force. Restore the previous setting if the change does not help. Stop if contact, binding or abnormal resistance occurs.');
  }
  if(unknownType)title='Identify the pickup before adjustment';
  return {title,status:unknownType?'baseline only':'listening comparison',checks,steps,facts,bassMm:b,trebleMm:t,contact:false};
}
