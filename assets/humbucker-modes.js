const fields={
  conductorCount:['2-conductor','3-conductor','4-conductor plus shield','Unknown'],
  humbuckerType:['Standard humbucker','Stacked/noiseless','Rail / blade','Unknown'],
  availableSwitch:['None','SPDT','DPDT mini-toggle','Push-pull DPDT','On-on-on DPDT','Unknown'],
  desiredOutput:['Maximum','Moderate','Lower / cleaner'],
  desiredClarity:['Warm/full','Balanced','Bright/clear'],
  noisePriority:['Required','Preferred','Not critical'],
  dropTolerance:['Low','Moderate','High'],
  existingWiring:['Stock / documented','Modified / documented','Unknown'],
};
const switchGuidance={
  None:'No switch is entered. Keep the present configuration as a reference; this tool is not evaluating permanent rewiring.',
  SPDT:'An SPDT can select one alternate mode, a full split, only if the correct series junction is accessible and documented. It cannot perform ordinary two-coil series/parallel switching.',
  'DPDT mini-toggle':'For an ordinary two-position DPDT, choose one alternate mode: series/parallel or series/split. Confirm the switch action and the exact diagram.',
  'Push-pull DPDT':'A two-position push-pull gives one alternate mode: series/parallel or series/split. It does not select all three modes.',
  'On-on-on DPDT':'Three modes may be possible only if the center contact pattern matches the pickup maker’s diagram. Do not infer the center connections from the switch name.',
  Unknown:'Identify the switch poles, positions and connections before shortlisting an alternate mode.',
};
const outputGuidance={
  Maximum:'Maximum output: begin with the series reference; a different configuration may have less output.',
  Moderate:'Moderate output: compare levels on the same pickup before choosing an alternate mode.',
  'Lower / cleaner':'Lower output: parallel is the first two-coil option to compare when the entered hardware supports it.',
};
const clarityGuidance={
  'Warm/full':'Warm/full goal: start with series.',
  Balanced:'Balanced goal: compare against series with the same cable and amp settings.',
  'Bright/clear':'Bright/clear goal: try the parallel comparison before treating a one-coil split as necessary.',
};
const noiseGuidance={
  Required:'Hum canceling required: a full split is excluded. Verify the two-coil connection and actual hum behavior.',
  Preferred:'Hum canceling preferred: compare two-coil options before an uncompensated full split.',
  'Not critical':'Hum canceling not critical: a documented full split can remain a comparison option.',
};
const dropGuidance={
  Low:'Low tolerance for a level drop: keep series as the reference and test switching at matched amp settings first.',
  Moderate:'Moderate level-drop tolerance: check the actual switch-to-switch level, then match playback level to compare tone.',
  High:'High tolerance for a level drop: a full split may offer more contrast if hum and the hardware allow it.',
};

export function planHumbuckerModes(input){
  for(const [key,options] of Object.entries(fields))if(!options.includes(input[key]))throw new RangeError('Choose a listed value for each field.');
  const {conductorCount,humbuckerType,availableSwitch,desiredOutput,desiredClarity,noisePriority,dropTolerance,existingWiring}=input;
  const two=conductorCount==='2-conductor',three=conductorCount==='3-conductor',unknownLeads=conductorCount==='Unknown';
  const noSwitch=availableSwitch==='None',spdt=availableSwitch==='SPDT',threePosition=availableSwitch==='On-on-on DPDT';
  const verifyModel=humbuckerType!=='Standard humbucker'||existingWiring==='Unknown'||unknownLeads;
  const verifySwitch=availableSwitch==='Unknown'||threePosition;
  const mode=(state,reason)=>({state,reason});
  const series=mode('reference','The conventional full two-coil comparison. Verify the actual installed connection; the tool does not infer what is wired now.');
  const parallel=two||three
    ?mode('blocked','Ordinary series/parallel needs independent access to both ends of each coil.')
    :noSwitch||spdt
      ?mode('blocked','No suitable two-pole selector is entered.')
      :verifyModel||verifySwitch
        ?mode('verify','Confirm independent coil ends, model wiring and switch contacts before treating parallel as a candidate.')
        :mode('candidate','Compare the two-coil, generally lower-output option. Correct wiring can retain hum cancellation.');
  const split=two
    ?mode('blocked','The entered two-conductor cable does not establish access to the series junction.')
    :noSwitch
      ?mode('blocked','No switch is entered for a selectable split.')
      :noisePriority==='Required'
        ?mode('excluded','A normal full split leaves one active coil and does not preserve the pickup’s own hum cancellation.')
        :three||verifyModel||verifySwitch
          ?mode('verify','Confirm a documented accessible series junction, separate shield arrangement and the switch contacts. Count alone does not prove a supported split.')
          :mode('candidate','Compare one active coil only if the maker documents split wiring. Expect possible hum and a level change.');
  const protectLevel=desiredOutput==='Maximum'||dropTolerance==='Low';
  const wantsParallel=desiredOutput==='Lower / cleaner'||desiredClarity==='Bright/clear';
  let title='Keep series as the comparison reference';
  if(verifyModel||availableSwitch==='Unknown'||(threePosition&&(parallel.state==='verify'||split.state==='verify')))title='Verify model and wiring before shortlisting';
  else if(!protectLevel&&wantsParallel&&parallel.state==='candidate')title='Compare parallel with the series reference';
  else if(!protectLevel&&desiredClarity!=='Warm/full'&&noisePriority==='Not critical'&&dropTolerance==='High'&&split.state==='candidate')title='Compare a coil split with the series reference';
  const checks=[
    ...[['Series',series],['Parallel',parallel],['Coil split',split]].map(([name,{state,reason}])=>`${name}: ${state} — ${reason}`),
    switchGuidance[availableSwitch],
    `${outputGuidance[desiredOutput]} ${clarityGuidance[desiredClarity]}`,
    `${noiseGuidance[noisePriority]} ${dropGuidance[dropTolerance]}`,
  ];
  const steps=[
    humbuckerType==='Standard humbucker'?'Confirm the exact pickup’s lead functions and shield in its maker’s diagram. Wire colors are not universal.':'Use the exact model’s diagram for a stacked, rail or unidentified pickup; construction labels do not establish split behavior.',
    existingWiring==='Unknown'?'Record the current connections before proposing a change. Do not assume a factory circuit.':existingWiring==='Modified / documented'?'Compare the modified circuit record with the pickup and switch documents before selecting a mode.':'Check the stock documentation against the actual pickup and switch before choosing a mode.',
    'Identify switch contacts with the instrument disconnected from powered gear. Use the documented mode map and test actual sound and hum before committing. No wiring approval or exact dB prediction is implied.',
  ];
  return {title,checks,steps,parallel,split,facts:[
    ['Pickup',`${humbuckerType}; ${conductorCount}`],['Switch',availableSwitch],['Current wiring',existingWiring],
    ['Sound goal',`${desiredOutput} output; ${desiredClarity}`],['Hum / level',`Hum cancellation: ${noisePriority}. Level-drop tolerance: ${dropTolerance}.`],
  ]};
}
