const campusStateKey='au';
const campusRecoveryPrefix='au-startup-recovery-';
const campusDefaultState=()=>({done:{},notes:{},hours:6});
// Optional and local; older backups without a profile remain valid.
function validStudentProfile(value){
  return value===undefined||Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&
    Object.keys(value).length===1&&typeof value.displayName==='string'&&value.displayName.length<=60&&
    value.displayName===value.displayName.trim()&&!/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(value.displayName));
}

const campusRecord=(value,type)=>Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&
  Object.values(value).every(entry=>typeof entry===type));

// Early saves used one of the two dates for a review, and sometimes
// persisted a revision marker without the later adaptive counters.
function campusLegacyReviews(value){
  const date=v=>typeof v==='string'&&auditDate(v);
  return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.values(value).every(row=>
    row&&typeof row==='object'&&!Array.isArray(row)&&Number.isInteger(row.step)&&row.step>=0&&row.step<=4&&
    typeof row.correct==='boolean'&&(date(row.date)||date(row.last))&&
    (row.date===undefined||date(row.date))&&(row.last===undefined||date(row.last))&&(row.due===undefined||date(row.due))));
}
function campusAdaptiveMarkers(value){
  return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.entries(value).every(([key,row])=>
    validAdaptiveBackup({adaptiveStates:{[key]:row}}) ||
    row&&typeof row==='object'&&!Array.isArray(row)&&Object.keys(row).every(k=>['step','due','history'].includes(k))&&
    Number.isInteger(row.step)&&row.step>=0&&row.step<=5&&auditDate(row.due)&&Array.isArray(row.history)&&row.history.length<=100&&
    row.history.every(item=>item&&auditDate(item.date)&&['again','hard','good','easy'].includes(item.rating))));
}

// Check the same field types as an imported backup, without requiring fields
// introduced after a user's older save. Keep valid fields and unknown metadata.
function campusStateChecks(){
  const single=(key,check)=>[key,value=>check(value)];
  const grouped=(key,check)=>[key,value=>check({[key]:value})];
  return new Map([
    single('done',v=>campusRecord(v,'boolean')),single('notes',v=>campusRecord(v,'string')),
    single('hours',v=>[3,6,10].includes(v)),single('studentProfile',validStudentProfile),single('history',v=>campusRecord(v,'boolean')),
    single('lessonRevisions',v=>campusRecord(v,'number')&&Object.values(v).every(n=>Number.isInteger(n)&&n>=1)),
    single('engineeringLabReports',validEngineeringLabReports),single('engineeringMastery',validEngineeringMastery),
    single('engineeringProjects',validEngineeringProjects),single('curriculum',validCurriculum),
    ...['activeCards','adaptiveMinutes','adaptiveSession'].map(key=>grouped(key,validAdaptiveBackup)),
    single('adaptiveStates',campusAdaptiveMarkers),
    ...['seminarArchive','historyMastery'].map(key=>grouped(key,validHistoryArchives)),
    single('seminarGrades',validSeminarGrades),single('noteDates',validNoteDates),
    ...['studyPlan','studySession','quizEvidence','studyJournal','exerciseEvidence'].map(key=>grouped(key,validAuditState)),
    single('quizAttempts',validQuizAttempts),single('lessonPaths',validLessonPaths),
    single('literary',validLiteraryState),single('practiceProjects',validPracticeProjects),single('libraryShelf',validLibraryShelf),
    single('diveReports',validDiveReports),single('fieldRecords',validFieldRecords),
    single('memoryCards',validMemoryCards),single('bookmarks',validBookmarks),single('readingTools',validReadingTools),
    single('studyMinutes',validStudyMinutes),single('assessments',validAssessments),single('reviews',campusLegacyReviews),
    single('physicsStudy',validPhysicsStudy),single('a1Inquiry',validA1InquiryState)
  ]);
}

// Non-destructive read. Keep the original byte-for-byte if any repair is needed.
function loadCampusState(getStorage){
  let raw;
  try {const storage=getStorage();raw=storage.getItem ? storage.getItem(campusStateKey) : storage[campusStateKey] ?? null;}
  catch {return {state:campusDefaultState(),unavailable:true};}
  if(raw===null)return {state:campusDefaultState(),fresh:true};
  let data;
  try {data=JSON.parse(raw);}
  catch {return {state:campusDefaultState(),original:raw};}
  if(!data||typeof data!=='object'||Array.isArray(data)||!safeBackupTree(data)){
    return {state:campusDefaultState(),original:raw};
  }
  const state={...data};
  let changed=false;
  for(const [key,check] of campusStateChecks()){
    if(!Object.hasOwn(data,key))continue;
    let valid=false;
    try{valid=check(data[key]);}catch{}
    if(!valid){
      const simple={
        done:x=>typeof x==='boolean',notes:x=>typeof x==='string',history:x=>typeof x==='boolean',
        lessonRevisions:x=>Number.isInteger(x)&&x>=1
      };
      if(Object.hasOwn(simple,key)&&data[key]&&typeof data[key]==='object'&&!Array.isArray(data[key])){
        state[key]=Object.fromEntries(Object.entries(data[key]).filter(([,entry])=>simple[key](entry)));
      }else delete state[key];
      changed=true;
    }
  }
  return {state:{...campusDefaultState(),...state},...(changed?{original:raw}:{})};
}

function archiveCampusOriginal(storage,raw){
  for(let i=1;i<=storage.length+1;i++){
    const key=campusRecoveryPrefix+i;
    const value=storage.getItem(key);
    if(value===raw)return;
    if(value===null){storage.setItem(key,raw);return;}
  }
  throw new Error('Impossible de conserver les données d’origine.');
}

function writeCampusState(storage,startup,state){
  const next=JSON.stringify(state);
  if(startup.unavailable)throw new Error('Le stockage était indisponible au démarrage. Recharge la page avant de réessayer.');
  if(startup.original!==undefined&&!startup.savedOriginal){
    if(storage.getItem(campusStateKey)!==startup.original)throw new Error('Les données ont changé dans un autre onglet.');
    archiveCampusOriginal(storage,startup.original);
    // If archiving fails, the original stays in its original key.
    startup.savedOriginal=true;
  }
  storage.setItem(campusStateKey,next);
}

function downloadCampusOriginal(raw,name){
  const url=URL.createObjectURL(new Blob([raw],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function mountCampusStorageNotice(startup){
  if(startup.original===undefined&&!startup.unavailable)return;
  const panel=document.createElement('section');
  panel.className='card';panel.id='campus-storage-notice';panel.setAttribute('role','status');
  const message=document.createElement('p');
  message.textContent=startup.unavailable?
    'Le stockage de ton navigateur est inaccessible. Recharge la page avant d’enregistrer.':
    'Certaines données locales sont illisibles. Les données valides restent disponibles et l’original est conservé.';
  panel.append(message);
  if(startup.original!==undefined){
    const button=document.createElement('button');button.type='button';button.textContent='Télécharger les données d’origine';
    button.onclick=()=>downloadCampusOriginal(startup.original,'academia-donnees-origine.txt');
    panel.append(button);
  }
  v.before(panel);
}

function appendCampusRecoveryCopies(root,storage){
  let copies=[];
  try{
    for(let i=0;i<storage.length;i++){
      const key=storage.key(i);
      if(key?.startsWith(campusRecoveryPrefix)&&/^\d+$/.test(key.slice(campusRecoveryPrefix.length)))copies.push(key);
    }
  }catch{return;}
  if(!copies.length)return;
  const section=document.createElement('details');section.className='card';
  const summary=document.createElement('summary');summary.textContent='Copies de récupération des données locales';section.append(summary);
  for(const key of copies.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))){
    const n=key.slice(campusRecoveryPrefix.length), button=document.createElement('button');
    button.type='button';button.textContent='Télécharger la copie '+n;button.onclick=()=>{
      const raw=storage.getItem(key);
      if(raw!==null)downloadCampusOriginal(raw,'academia-donnees-origine-'+n+'.txt');
    };section.append(button);
  }
  root.append(section);
}

function validDiveReports(rows){
 if(rows===undefined)return true;
 return !!rows&&typeof rows==='object'&&!Array.isArray(rows)&&Object.entries(rows).every(([id,r])=>
  (marineCycleTwoIds.includes(id)||(typeof marineCycleFourIds!=="undefined"&&marineCycleFourIds.includes(id))||(typeof marineCycleThreeIds!=="undefined"&&marineCycleThreeIds.includes(id)))&&r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===6&&
  Array.isArray(r.sites)&&r.sites.every(i=>[0,1,2].includes(i))&&new Set(r.sites).size===r.sites.length&&
  typeof r.hyp==='string'&&r.hyp.length<=800&&typeof r.text==='string'&&r.text.length<=3000&&
  typeof r.value==='string'&&r.value.length<=20&&[-1,0,1,2].includes(r.choice)&&typeof r.submitted==='boolean'&&
  (!r.submitted||r.sites.length===3&&r.choice>=0&&r.text.trim()!==''&&/^\d+([.,]\d+)?$/.test(r.value.trim())));
}
