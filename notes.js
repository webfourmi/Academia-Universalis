function validAdaptiveBackup(data){
 const date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 const rating=x=>['again','hard','good','easy'].includes(x);
 const integer=x=>Number.isSafeInteger(x)&&x>=0;
 const record=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(data.activeCards!==undefined&&!ActiveNotebook.valid(data.activeCards))return false;
 if(data.adaptiveMinutes!==undefined&&(!Array.isArray(data.adaptiveMinutes)||data.adaptiveMinutes.length!==7||!data.adaptiveMinutes.every(x=>integer(x)&&x<=180)))return false;
 if(data.adaptiveStates!==undefined&&(!record(data.adaptiveStates)||!Object.values(data.adaptiveStates).every(x=>record(x)&&integer(x.step)&&x.step<=5&&integer(x.attempts)&&integer(x.successes)&&x.successes<=x.attempts&&integer(x.streak)&&x.streak<=x.successes&&Array.isArray(x.days)&&x.days.length<=30&&x.days.every(date)&&(x.last===null||date(x.last))&&(x.due===null||date(x.due))&&Array.isArray(x.history)&&x.history.length<=100&&x.history.every(h=>record(h)&&date(h.date)&&rating(h.rating)))))return false;
 const s=data.adaptiveSession;
 return s==null||(record(s)&&s.version===1&&date(s.created)&&['recommended','weak','free','mixed'].includes(s.mode)&&Number.isFinite(s.minutes)&&s.minutes>=1&&s.minutes<=180&&Array.isArray(s.queue)&&s.queue.length<=180&&s.queue.every(x=>typeof x==='string')&&integer(s.cursor)&&s.cursor<=s.queue.length&&Array.isArray(s.answers)&&s.answers.length===s.cursor&&s.answers.every((a,i)=>record(a)&&a.id===s.queue[i]&&date(a.date)&&rating(a.rating)&&(a.correct===null||typeof a.correct==='boolean')&&(a.choice===null||integer(a.choice))));
}
function downloadBackup(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)], {type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportNotes() {
  downloadBackup({format:'academia-notes', version:2, notes:S.notes, noteDates:S.noteDates, readingTools:S.readingTools}, 'academia-notes-'+localStudyDate()+'.json');
}

function canChooseBackupFolder() {
  return typeof window.showDirectoryPicker==='function' && typeof indexedDB!=='undefined';
}

function backupFolderSetting(action='get', value, key='folder') {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('academia-backup-settings',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('settings');
    req.onerror=()=>reject(req.error);
    req.onblocked=()=>reject(new Error('Réglages de sauvegarde indisponibles'));
    req.onsuccess=()=>{
      const db=req.result;
      try{
        const tx=db.transaction('settings',action==='get'?'readonly':'readwrite');
        const store=tx.objectStore('settings');
        const operation=action==='put'?store.put(value,key):store[action](key);
        tx.oncomplete=()=>{db.close();resolve(operation.result);};
        tx.onabort=()=>{db.close();reject(tx.error);};
      }catch(error){db.close();reject(error);}
    };
  });
}

let backupFolderLoading;
let backupActionInProgress=false;

function readBackupFolder() {
  if(!backupFolderLoading)backupFolderLoading=backupFolderSetting().catch(error=>{
    backupFolderLoading=undefined;
    throw error;
  });
  return backupFolderLoading;
}

function backupFolderMessage(message) {
  const status=v.querySelector('#backup-folder-status');
  if(status)status.textContent=message;
}

function showBackupFolderName(folder) {
  backupFolderMessage(folder?'Dossier mémorisé : '+folder.name+'.':'Aucun dossier choisi. Tes sauvegardes seront téléchargées.');
  const forget=v.querySelector('#backup-folder-forget');
  if(forget)forget.hidden=!folder;
}

async function refreshBackupFolder() {
  if(!canChooseBackupFolder()){
    backupFolderMessage('Ce navigateur ne permet pas de mémoriser un dossier. Le téléchargement reste disponible.');
    return;
  }
  try{
    const pending=readBackupFolder();
    const folder=await pending;
    if(pending===backupFolderLoading&&!backupActionInProgress)showBackupFolderName(folder);
  }catch{backupFolderMessage('Impossible de lire le dossier mémorisé. Tu peux toujours télécharger ta sauvegarde.');}
}

async function chooseBackupFolder() {
  if(!canChooseBackupFolder()||backupActionInProgress)return;
  backupActionInProgress=true;
  try{
    const folder=await window.showDirectoryPicker({id:'academia-backups',mode:'readwrite'});
    await backupFolderSetting('put',folder);
    backupFolderLoading=Promise.resolve(folder);
    showBackupFolderName(folder);
  }catch(error){
    if(error?.name==='AbortError'){
      try{showBackupFolderName(await readBackupFolder());}
      catch{backupFolderMessage('Aucun changement apporté au dossier.');}
    }else backupFolderMessage('Impossible de mémoriser ce dossier. Le téléchargement reste disponible.');
  }finally{backupActionInProgress=false;}
}

async function forgetBackupFolder() {
  if(!canChooseBackupFolder()||backupActionInProgress)return;
  backupActionInProgress=true;
  try{
    await backupFolderSetting('delete');
    backupFolderLoading=Promise.resolve(undefined);
    showBackupFolderName();
  }catch{backupFolderMessage('Impossible d’oublier ce dossier.');}
  finally{backupActionInProgress=false;}
}

async function backup(asDownload=false) {
  if(backupActionInProgress)return;
  backupActionInProgress=true;
  try{
    const date=localStudyDate();
    const {studySession,...data}=S;
    if(studySession)data.studySession={...studySession,elapsed:sessionElapsed(studySession),started:null};
    if(data.fieldRecords?.length){
      try{Object.assign(data,await fieldSnapshot(data));}
      catch{backupFolderMessage('Export interrompu. Une photo du carnet naturaliste est indisponible. Vérifie les fiches avant de réessayer.');return;}
    }
    const folder=!asDownload&&canChooseBackupFolder()?await readBackupFolder():null;
    let message='Dernier export lancé le '+date+'.';
    if(folder){
      const mode={mode:'readwrite'};
      if(await folder.queryPermission(mode)!=='granted'&&await folder.requestPermission(mode)!=='granted'){
        backupFolderMessage('Autorisation d’écriture refusée. Réessaie ou choisis « Télécharger sans utiliser ce dossier ».');
        return;
      }
      const time=new Date().toISOString().slice(11,23).replace(/[:.]/g,'-');
      const name='academia-sauvegarde-'+date+'-'+time+'-'+crypto.randomUUID().slice(0,8)+'.json';
      const file=await folder.getFileHandle(name,{create:true});
      const stream=await file.createWritable();
      try{
        await stream.write(JSON.stringify(data,null,2));
        await stream.close();
      }catch(error){
        try{await stream.abort();}catch{}
        throw error;
      }
      message='Sauvegarde enregistrée dans « '+folder.name+' » : '+name;
    }else downloadBackup(data,'academia-sauvegarde-'+date+'.json');
    try{localStorage.setItem('au-export-date',date);}catch{}
    backupFolderMessage(message);
    const status=v.querySelector('#last-export');
    if(status)status.textContent=message;
  }catch{
    backupFolderMessage('Impossible d’enregistrer la sauvegarde dans ce dossier. Choisis un autre dossier ou télécharge le fichier.');
  }finally{backupActionInProgress=false;}
}

let restoreFolderBusy=false;
let restoreFolderFiles=new Map();

function restoreFolderMessage(message) {
  const status=v.querySelector('#restore-folder-status');
  if(status)status.textContent=message;
}

function hideRestoreFolderFiles() {
  restoreFolderFiles=new Map();
  const panel=v.querySelector('#restore-folder-list');
  if(panel)panel.hidden=true;
}

function showRestoreFolderName(folder) {
  restoreFolderMessage(folder?'Dossier de chargement mémorisé : '+folder.name+'.':'Aucun dossier de chargement mémorisé.');
  for(const id of ['#restore-folder-browse','#restore-folder-forget']){
    const button=v.querySelector(id);
    if(button)button.hidden=!folder;
  }
}

async function refreshRestoreFolder() {
  const status=v.querySelector('#restore-folder-status');
  if(!status||restoreFolderBusy)return;
  try{
    const folder=await backupFolderSetting('get',undefined,'restoreFolder');
    if(!restoreFolderBusy&&v.querySelector('#restore-folder-status')===status)showRestoreFolderName(folder);
  }catch{if(v.querySelector('#restore-folder-status')===status)restoreFolderMessage('Impossible de lire le dossier mémorisé. Tu peux toujours utiliser « Importer » pour choisir un fichier.');}
}

async function chooseRestoreFolder() {
  if(!canChooseBackupFolder()||restoreFolderBusy)return;
  restoreFolderBusy=true;
  try{
    const folder=await window.showDirectoryPicker({id:'academia-restore',mode:'read'});
    await backupFolderSetting('put',folder,'restoreFolder');
    hideRestoreFolderFiles();
    showRestoreFolderName(folder);
  }catch(error){
    if(error?.name!=='AbortError')restoreFolderMessage('Impossible de mémoriser ce dossier de chargement.');
  }finally{restoreFolderBusy=false;}
}

async function forgetRestoreFolder() {
  if(restoreFolderBusy)return;
  restoreFolderBusy=true;
  try{
    await backupFolderSetting('delete',undefined,'restoreFolder');
    hideRestoreFolderFiles();
    showRestoreFolderName();
  }catch{restoreFolderMessage('Impossible d’oublier ce dossier de chargement.');}
  finally{restoreFolderBusy=false;}
}

async function browseRestoreFolder() {
  if(restoreFolderBusy)return;
  restoreFolderBusy=true;
  hideRestoreFolderFiles();
  const panel=v.querySelector('#restore-folder-list');
  try{
    const folder=await backupFolderSetting('get',undefined,'restoreFolder');
    if(!folder){showRestoreFolderName();return;}
    const permission={mode:'read'};
    if(await folder.queryPermission(permission)!=='granted'&&await folder.requestPermission(permission)!=='granted'){
      restoreFolderMessage('Autorisation de lecture refusée. Réessaie ou choisis un fichier avec « Importer ».');
      return;
    }
    const files=new Map();
    for await(const [name,handle] of folder.entries()){
      if(handle.kind==='file'&&/\.json$/i.test(name))files.set(name,handle);
    }
    const select=v.querySelector('#restore-folder-files');
    if(!select||!panel?.isConnected)return;
    if(!files.size){
      restoreFolderMessage('Aucun fichier JSON dans « '+folder.name+' ». Tu peux choisir un autre dossier ou utiliser « Importer ».');
      return;
    }
    restoreFolderFiles=files;
    select.replaceChildren(new Option('Choisir un fichier JSON',''),...[...files.keys()].sort((a,b)=>b.localeCompare(a,'fr')).map(name=>new Option(name,name)));
    panel.hidden=false;
    showRestoreFolderName(folder);
    select.focus();
  }catch{
    restoreFolderMessage('Impossible d’ouvrir ce dossier. Choisis un autre dossier ou utilise « Importer ».');
  }finally{restoreFolderBusy=false;}
}

async function restoreFromRememberedFolder() {
  if(restoreFolderBusy)return;
  const name=v.querySelector('#restore-folder-files')?.value;
  const handle=restoreFolderFiles.get(name);
  if(!handle){restoreFolderMessage('Sélectionne le fichier à importer.');return;}
  restoreFolderBusy=true;
  const status=v.querySelector('#restore-folder-status');
  try{
    const file=await handle.getFile();
    if(status!==v.querySelector('#restore-folder-status'))return;
    // Reuse the same validation, confirmation and previous-copy logic as the file input.
    await restore({files:[file],value:''});
  }catch{restoreFolderMessage('Impossible de lire le fichier. Rouvre le dossier ou utilise « Importer ».');}
  finally{
    restoreFolderBusy=false;
    if(status!==v.querySelector('#restore-folder-status'))refreshRestoreFolder();
  }
}

function safeBackupTree(value, depth = 0) {
  if (depth > 40) return false;
  if (value === null || typeof value !== 'object') return true;
  return Object.keys(value).every(key =>
    !['__proto__','constructor','prototype'].includes(key) &&
    safeBackupTree(value[key], depth + 1));
}

function validHistoryArchives(data){
 const map=(value,check)=>value===undefined||Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.values(value).every(entries=>Array.isArray(entries)&&entries.every(check)));
 const date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
 return map(data.seminarArchive,x=>x&&date(x.date)&&['first','revised'].includes(x.stage)&&typeof x.text==='string'&&typeof x.feedback==='string'&&(x.grade===null||(typeof x.grade==='number'&&Number.isFinite(x.grade)&&x.grade>=0&&x.grade<=20)))&&map(data.historyMastery,x=>x&&date(x.date)&&Number.isInteger(x.level)&&x.level>=0&&x.level<=5&&typeof x.evidence==='string');
}

async function restore(input) {
  let importedPhotos=[];
  const file = input.files[0];
  if (!file) return;
  const status = v.querySelector('#notes-import-status');
  let data;
  try {
    if (file.size > 100 * 1024 * 1024) throw new Error('Fichier trop volumineux');
    data = JSON.parse((await file.text()).replace(/^\uFEFF/,''));
    if (file.size > 10 * 1024 * 1024 && !data?.fieldImages) throw new Error('Fichier trop volumineux');
    if (!safeBackupTree(data)) throw new Error('Structure invalide');
  } catch {
    status.textContent = file.size>100*1024*1024?'Le fichier dépasse la limite de restauration de 100 Mo.':'Choisis le fichier .json téléchargé depuis Academia Universalis.';
    input.value = '';
    return;
  }
  if (data?.format === 'academia-notes') {
    await importNotes(input,data);
    return;
  }
  const records = (value,type) => value && typeof value === 'object' &&
    !Array.isArray(value) && Object.values(value).every(entry=>typeof entry === type);
  try {
    if ((data?.diveReports!==undefined&&!validDiveReports(data.diveReports)) || !fieldBackupValid(data||{}) || !validStudentProfile(data?.studentProfile) || !validEngineeringLabReports(data?.engineeringLabReports) || !validEngineeringMastery(data?.engineeringMastery) || !validEngineeringProjects(data?.engineeringProjects) || !validCurriculum(data?.curriculum) || !validAdaptiveBackup(data) || !validHistoryArchives(data) || !validSeminarGrades(data.seminarGrades) || !validNoteDates(data.noteDates) || !validAuditState(data) || !validQuizAttempts(data.quizAttempts) || !validLessonPaths(data.lessonPaths) || !validLiteraryState(data?.literary) || !validPracticeProjects(data?.practiceProjects) || !validLibraryShelf(data?.libraryShelf) || !validMemoryCards(data?.memoryCards) || !validBookmarks(data?.bookmarks) || !validReadingTools(data?.readingTools) || !validStudyMinutes(data?.studyMinutes) || !validAssessments(data?.assessments) || !validReviews(data?.reviews) || !validPhysicsStudy(data?.physicsStudy) || !validA1InquiryState(data?.a1Inquiry) ||
        !records(data?.done,'boolean') || !records(data.notes,'string') ||
        (data.history !== undefined && !records(data.history,'boolean')) ||
        (data.lessonRevisions !== undefined && (!records(data.lessonRevisions,'number') ||
          !Object.values(data.lessonRevisions).every(value=>Number.isInteger(value) && value>=1))) ||
        ![3,6,10].includes(data.hours)) {
      status.textContent = 'Ce fichier JSON ne correspond pas à une sauvegarde Academia valide.';
      return;
    }
    if (!confirm('Remplacer les notes, la progression, le rythme et le profil (s’il figure dans le fichier) sur cet appareil par cette sauvegarde ?'+(data.fieldRecords?' Les fiches naturalistes et leurs photos seront aussi remplacées.':''))) return;
    if(data.fieldImages)importedPhotos=await fieldRestoreImages(data);
    if(data.fieldRecords===undefined&&S.fieldRecords)data.fieldRecords=S.fieldRecords;
    let oldPhotos=[];
    try{oldPhotos=(JSON.parse(localStorage.getItem('au-before-restore')||'{}').fieldRecords||[]).map(r=>r.photo).filter(Boolean);}catch{}
    const previous = JSON.stringify(S);
    localStorage.setItem('au-before-restore', previous);
    if(data.studySession)data.studySession.started=null;
    if(data.studentProfile===undefined&&S.studentProfile!==undefined)data.studentProfile=S.studentProfile;
    data=migrateCampusRevisionIdentities(data);
    persistCampusState(data);
    S = data;
    importedPhotos=[];
    if(oldPhotos.length)void fieldDiscard(oldPhotos);
    render();
    v.querySelector('#notes-import-status')?.append('Sauvegarde restaurée.');
  } catch {
    if(importedPhotos.length)await fieldDiscard(importedPhotos);
    if (status) status.textContent = 'Impossible de terminer la restauration. Une copie préalable est conservée si son enregistrement a réussi.';
  } finally {
    input.value = '';
  }
}

async function importNotes(input, parsedData) {
  const status = v.querySelector('#notes-import-status');
  const file = input.files[0];
  if (!file) return;
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error('Fichier trop volumineux');
    const data = parsedData ?? JSON.parse((await file.text()).replace(/^\uFEFF/,''));
    if (!safeBackupTree(data)) throw new Error('Structure invalide');
    const notes = data?.notes;
    const supported = data?.format === 'academia-notes'
      ? [1,2].includes(data.version)
      : data?.done && typeof data.done === 'object';
    if (!supported || !notes || typeof notes !== 'object' || Array.isArray(notes) ||
        !Object.values(notes).every(note => typeof note === 'string')) {
      throw new Error('Format de notes invalide');
    }

    if(!validNoteDates(data.noteDates))throw new Error('Dates invalides');
    const noteDates={...S.noteDates};
    const merged = new Map(Object.entries(S.notes));
    let added = 0;
    let conflicts = 0;
    for (const [key, note] of Object.entries(notes)) {
      if (!note.trim() || merged.get(key) === note) continue;
      if (merged.get(key)?.trim()) {
        conflicts++;
        continue;
      }
      merged.set(key, note);
      if(data.noteDates?.[key])noteDates[key]=data.noteDates[key];else delete noteDates[key];
      added++;
    }

    const incoming=data.readingTools;
    if(incoming!==undefined&&!validReadingTools(incoming))throw new Error('Annotations invalides');
    const existing=S.readingTools||{theme:'light',size:100,marks:{}};
    const marks={...existing.marks};
    for(const [key,mark] of Object.entries(incoming?.marks||{})){if(Object.hasOwn(marks,key)){if(JSON.stringify(marks[key])!==JSON.stringify(mark))conflicts++;}else{marks[key]=mark;added++;}}
    if (added) {
      const next = {...S, notes:Object.fromEntries(merged),noteDates,readingTools:{...existing,marks}};
      persistCampusState(next);
      S = next;
    }
    if (tab !== 6 && tab !== 15) return;
    if (added) {
      render();
      v.querySelector('#notes-backup-panel').open = true;
    }
    const message = added === 1 ? '1 note ajoutée.' : added+' notes ajoutées.';
    const retained = conflicts === 1 ? ' 1 note différente a été conservée dans sa version locale.'
      : conflicts ? ' '+conflicts+' notes différentes ont été conservées dans leur version locale.' : '';
    v.querySelector('#notes-import-status').textContent = message + retained;
  } catch {
    status.textContent = 'Impossible d’importer ces notes. Choisis un fichier de notes ou une sauvegarde Academia valide.';
  } finally {
    input.value = '';
  }
}

function notebookCourseSubject(course) {
  if(course.key==='antiquite')return 'Histoire';
  if(course.key==='chinois')return 'Langues';
  const year=(course.year||1)-1;
  const index=upperYears[year-1]?.findIndex(entry=>entry.key===course.key);
  return raw[year]?.[index]?.[0]||course.title.split(' · ')[0];
}

function notebookCategory(key) {
  const lesson = lessonForNote(key);
  if (lesson) return [lesson.course.year || 1,notebookCourseSubject(lesson.course)];
  const annual=typeof a1WrittenEvidence==='function'?a1WrittenEvidence(key):null;
  if(annual){
    if(annual.project.course==='math')return [1,'Mathématiques'];
    const target=campusCatalog().find(course=>course.key===annual.project.course);
    if(target)return [1,notebookCourseSubject(target)];
  }
  const archive = /^(\d+)-(\d+)-\d+$/.exec(key);
  if (archive && raw[archive[1]]?.[archive[2]]) return [Number(archive[1])+1,raw[archive[1]][archive[2]][0]];
  return key.startsWith('synthese:') ? [1,'Travaux de synthèse'] : [0,'Autres notes'];
}

let notebookSubject = '';
let notebookBook;

function openSubjectNotebook(subject, book) {
  notebookSubject = subject;
  notebookBook = book;
  go(6);
}

function showNotebook() {
  const entries = Object.entries(S.notes).filter(([key,note])=>note.trim()&&!key.startsWith('math-carnet-'));
  const categories=entries.map(([key])=>notebookCategory(key));
  const passageSubjects=notebookPassages().map(x=>x.target?notebookCourseSubject(x.target.course):'Autres notes');
  const usedSubjects=new Set([...categories.map(([,subject])=>subject),...passageSubjects]);
  // Les copies verrouillées n’ont pas de bouton Modifier ; la clé de la note reste stable après le tri chronologique.
  if(S.fieldRecords?.length)usedSubjects.add(notebookCourseSubject(marineBiologyCourse));
  const categoriesByKey=new Map(entries.map(([key],index)=>[key,categories[index]]));
  const subjects=[...new Set([
    'Mathématiques', 'Littérature',
    ...allStudyCourses().map(notebookCourseSubject),
    ...raw.flatMap(year=>year.map(([title])=>title)),
    ...categories.map(([,subject])=>subject),
    ...passageSubjects
  ])].sort((a,b)=>Number(usedSubjects.has(b))-Number(usedSubjects.has(a))||a.localeCompare(b,'fr'));
  if(!subjects.includes(notebookSubject))notebookSubject='';
  v.innerHTML = `<section class="study-notebook">
    <header class="notebook-cover"><h2>Mon carnet</h2></header>
    <nav class="notebook-tabs" aria-label="Matières du carnet">
      ${['',...subjects].map((subject,index)=>`<button type="button" data-notebook-tab="${index}" aria-pressed="${subject===notebookSubject}">${e(subject||'Toutes')}</button>`).join('')}
    </nav>
    <div class="notebook-page">
    <button type="button" id="field-shortcut" hidden>Carnet naturaliste · Biologie marine</button>
    <section id="field-notebook" hidden></section>
    <div class="library-filters notebook-filters"><label for="note-year">Année
      <select id="note-year"><option value="">Toutes</option>
      ${years.map((_,index)=>`<option value="${index+1}">Année ${index+1}</option>`).join('')}<option value="0">Autres notes</option></select>
    </label><label for="note-search">Rechercher dans mes notes
      <input type="search" id="note-search"></label></div>
    <div class="notebook-tools"><p id="note-count" role="status"></p><button type="button" data-campus-click="showSpace|Portfolio">Mon portfolio</button></div>
    <div id="notebook-math" hidden></div><div id="notebook-literature" hidden></div>
    <div id="notebook-entries">${entries.map(([key,note],index)=>`
      <article class="card note-entry" tabindex="-1" data-note-key="${e(key)}"><h3>${(lessonForNote(key)||historyCycleAssessmentForNote(key)||engineeringExamAnswer(key)||a1WrittenEvidence(key))?`<button class="title-action" type="button" data-note-lesson="${index}">${e(noteTitle(key))}</button>`:e(noteTitle(key))}</h3>
      <p class="note-text">${e(note)}</p>${marineExamOwnsNote(key)?`<p>Copie ou note d’examen : ouvrir l’épreuve pour consulter ou noter.</p>`:`<button type="button" data-edit-note="${index}">Modifier</button>`}</article>`).join('')}</div>
    </div></section>${backupControls()}`;
  refreshBackupFolder();
  refreshRestoreFolder();
  appendPassageNotebook();
  unifyNotebookTimeline();
  for(const card of v.querySelectorAll('.note-entry')){
    const key=card.dataset.noteKey;
    renderScientificText(card.querySelector('.note-text'),S.notes[key]);
    const target=lessonForNote(key);
    if(!target)continue;
    const button=document.createElement('button');button.type='button';button.textContent='Créer une carte de révision';
    button.onclick=()=>{
      const question=prompt('Question de révision');if(!question?.trim())return;
      const answer=prompt('Réponse attendue',S.notes[key]);if(!answer?.trim())return;
      try{const cards=ActiveNotebook.create(S.activeCards||[],{courseKey:target.course.key,lessonId:target.lesson?.id,sourceNote:key,prompt:question,answer},crypto.randomUUID(),localStudyDate());if(auditSave({activeCards:cards}))button.textContent='Carte enregistrée';}catch(err){alert(err.message);}
    };card.append(button);
  }
  {
    const year=v.querySelector('#note-year');
    const tabs=[...v.querySelectorAll('[data-notebook-tab]')];
    const tabSubjects=['',...subjects];
    const math=v.querySelector('#notebook-math');
    const literature=v.querySelector('#notebook-literature');
    const cards=[...v.querySelectorAll('.note-entry')];
    const filter=()=>{
      let count=0;
      const query=v.querySelector('#note-search').value.toLocaleLowerCase('fr');
      cards.forEach(card=>{
        const [entryYear,entrySubject]=categoriesByKey.get(card.dataset.noteKey);
        card.hidden=Boolean((year.value && Number(year.value)!==entryYear)||(notebookSubject && notebookSubject!==entrySubject));
        if(!card.hidden&&query&&!card.textContent.toLocaleLowerCase('fr').includes(query))card.hidden=true;
        if (!card.hidden) count++;
      });
      for(const card of v.querySelectorAll('[data-passage-entry]')){card.hidden=Boolean((year.value&&Number(year.value)!==Number(card.dataset.year))||(notebookSubject&&notebookSubject!==card.dataset.subject));if(!card.hidden&&query&&!card.textContent.toLocaleLowerCase('fr').includes(query))card.hidden=true;if(!card.hidden)count++;}
      v.querySelector('#note-count').textContent=count ? `${count} note${count===1?'':'s'}` : 'Aucune note de cours pour cette sélection.';
    };
    function selectSubject(subject) {
      notebookSubject=subject;
      tabs.forEach((button,index)=>button.setAttribute('aria-pressed',String(tabSubjects[index]===subject)));
      const shortcut=v.querySelector('#field-shortcut');
      shortcut.hidden=Boolean(subject)||(!S.fieldRecords?.length&&curriculumMode()!=='biologie-marine');
      shortcut.onclick=()=>selectSubject(notebookCourseSubject(marineBiologyCourse));
      const natural=v.querySelector('#field-notebook');
      natural.hidden=subject!==notebookCourseSubject(marineBiologyCourse);
      if(!natural.hidden&&!natural.hasChildNodes())mountFieldNotebook(natural);
      math.hidden=subject!=='Mathématiques';
      literature.hidden=subject!=='Littérature';
      if(!math.hidden&&!math.hasChildNodes())showMathNotebook(math);
      if(!literature.hidden&&!literature.hasChildNodes())literaryPanel('Carnet littéraire',notebookBook,literature);
      filter();
    }
    tabs.forEach((button,index)=>button.onclick=()=>selectSubject(tabSubjects[index]));
    year.onchange=filter;
    v.querySelector('#note-search').oninput=filter;
    selectSubject(notebookSubject);
    tabs.find(button=>button.getAttribute('aria-pressed')==='true')?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  v.querySelectorAll('[data-note-lesson]').forEach(button=>{
    button.onclick=()=>openNotebookLesson(entries[Number(button.dataset.noteLesson)][0]);
  });
  v.querySelectorAll('[data-edit-note]').forEach(button=>button.onclick=()=>{
    const index = Number(button.dataset.editNote);
    const [key] = entries[index];
    const card = button.closest('article');
    const form = document.createElement('form');
    form.innerHTML = `<label for="note-edit-${index}">Texte de la note</label>
      <textarea id="note-edit-${index}" rows="6" required></textarea>
      <button>Enregistrer</button> <button type="button" data-cancel>Annuler</button>
      <p role="status"></p>`;
    const input = form.querySelector('textarea');
    input.value = S.notes[key];
    const preview = card.querySelector('.note-text');
    preview.hidden = true;
    button.hidden = true;
    card.append(form);
    input.focus();
    function closeEditor() {
      preview.hidden = false;
      button.hidden = false;
      form.remove();
      button.focus();
    }
    form.querySelector('[data-cancel]').onclick = closeEditor;
    form.onsubmit = event => {
      event.preventDefault();
      if (!input.value.trim()) {
        form.querySelector('[role="status"]').textContent = 'Écris une note avant de l’enregistrer.';
        input.focus();
        return;
      }
      if(a1WrittenEvidence(key)?.isGrade&&examGrade(input.value)===undefined){
        form.querySelector('[role="status"]').textContent='Saisir une note comprise entre 0 et 20.';
        input.focus();return;
      }
      try {
        const next = {...S,notes:{...S.notes,[key]:input.value},noteDates:updatedNoteDates(key)};
        persistCampusState(next);
        S = next;
        renderScientificText(preview,input.value);
        closeEditor();
        showNotebook();
        v.querySelector('#notes-import-status').textContent = 'Note enregistrée.';
      } catch {
        form.querySelector('[role="status"]').textContent = 'Impossible d’enregistrer la note. Ton texte est toujours dans le champ.';
      }
    };
  });
}


async function recoverPreviousBackup() {
  const status = v.querySelector('#notes-import-status');
  try {
    const raw = localStorage.getItem('au-before-restore');
    if (!raw) { status.textContent = 'Aucune copie précédente disponible.'; return; }
    const previous = JSON.parse(raw);
    if (!safeBackupTree(previous) || !previous || typeof previous.notes !== 'object' || !previous.notes || typeof previous.done !== 'object' || !previous.done) throw new Error('Copie invalide');
    downloadBackup(await fieldSnapshot(previous), 'academia-sauvegarde-precedente.json');
    status.textContent = 'Copie précédente exportée. Pour la restaurer, utilise le bouton Importer.';
  } catch {
    status.textContent = 'Impossible de récupérer la copie précédente.';
  }
}

function backupControls() {
  return `<details id="notes-backup-panel" class="card"><summary>Sauvegarder mes notes</summary><p><button data-campus-click="exportNotes">Exporter mes notes</button></p>
    <label>Importer des notes <input type="file" accept=".json,application/json" data-campus-change="importNotes"></label>
  </details>
  <p id="backup-folder-status" role="status"></p>
  ${canChooseBackupFolder()?`<p><button id="backup-folder-choose" type="button" data-campus-click="chooseBackupFolder">Choisir ou changer le dossier de sauvegarde</button>
    <button id="backup-folder-forget" type="button" data-campus-click="forgetBackupFolder" hidden>Oublier ce dossier</button>
    <button id="backup-folder-export" type="button" data-campus-click="backup|true">Télécharger sans utiliser ce dossier</button></p>`:''}
  ${canChooseBackupFolder()?`<section class="card" aria-label="Dossier de chargement">
    <p id="restore-folder-status" role="status"></p>
    <p><button id="restore-folder-choose" type="button" data-campus-click="chooseRestoreFolder">Choisir ou changer le dossier de chargement</button>
    <button id="restore-folder-forget" type="button" data-campus-click="forgetRestoreFolder" hidden>Oublier le dossier de chargement</button>
    <button id="restore-folder-browse" type="button" data-campus-click="browseRestoreFolder" hidden>Ouvrir mon dossier de chargement</button></p>
    <p id="restore-folder-list" hidden><label>Fichier à importer <select id="restore-folder-files"></select></label>
    <button id="restore-folder-load" type="button" data-campus-click="restoreFromRememberedFolder">Importer le fichier choisi</button></p>
  </section>`:''}
  <p id="notes-import-status" role="status"></p>
  <p><button type="button" data-campus-click="recoverPreviousBackup">Récupérer la sauvegarde précédente</button></p><p><button data-campus-click="backup">Exporter ma sauvegarde</button> <label>Importer <input type="file" accept=".json,application/json" data-campus-change="restore"></label></p>`;
}

function showBackup() {
  let lastExport;try{lastExport=localStorage.getItem('au-export-date');}catch{}
  v.innerHTML=`<h2>Mes données</h2>
    <p id="last-export" role="status">${lastExport?'Dernier export lancé le '+e(lastExport)+'.':'Aucun export enregistré sur cet appareil.'}</p>
    <p>Pour changer d’appareil, exporte le fichier complet puis importe-le sur l’autre appareil.</p>
    <p>La sauvegarde complète contient ton profil local, tes notes, ta progression et tes évaluations. Tu peux aussi exporter uniquement tes notes.</p>
    ${backupControls()}`;
  try{appendCampusRecoveryCopies(v,localStorage);}catch{}
  refreshBackupFolder();
  refreshRestoreFolder();
}

function notebookPassages(){
  return Object.entries(S.readingTools?.marks||{}).filter(([,m])=>m.note?.trim()||m.highlight||m.ranges?.length).map(([key,mark])=>{
    const passage=parseReadingPassageKey(key);
    return {key,mark,section:passage?.section,paragraph:passage?.paragraph,
      target:passage?locateLesson(passage.courseKey,passage.lessonId):undefined};
  }).sort((a,b)=>(b.mark.updatedAt||'').localeCompare(a.mark.updatedAt||''));
}
function appendPassageNotebook(){
  const panel=document.createElement('section');panel.className='card';
  panel.innerHTML='<h3>Annotations et surlignages des cours</h3><label>Rechercher <input type="search" data-passage-search></label><div data-passage-list></div>';
  v.querySelector('#notebook-entries').after(panel);
  const list=panel.querySelector('[data-passage-list]');
  const entries=notebookPassages();
  if(!entries.length)list.textContent='Aucune annotation de passage.';
  for(const {key,mark,section,paragraph,target} of entries){
    const lesson=target?.course.lessons[target.index];
    const card=document.createElement('article');card.className='card';card.dataset.passageEntry='';card.dataset.date=mark.updatedAt||mark.createdAt||'';card.dataset.noteKey=key;card.dataset.year=target?(target.course.year||1):0;card.dataset.subject=target?notebookCourseSubject(target.course):'Autres notes';card.tabIndex=-1;
    const heading=document.createElement('h4');heading.textContent=target?target.course.title+' · '+lesson.title:key;card.append(heading);
    const date=document.createElement('p');date.textContent=mark.createdAt?'Créée le '+new Date(mark.createdAt).toLocaleString('fr-FR'):'Date d’origine inconnue';if(mark.updatedAt)date.textContent+=' · Modifiée le '+new Date(mark.updatedAt).toLocaleString('fr-FR');card.append(date);
    const label=document.createElement('p');label.textContent=(lesson?.sections[section]?.[0]||'Passage non identifié')+(Number.isInteger(paragraph)?' · Paragraphe '+(paragraph+1):'');card.append(label);
    const note=document.createElement('div');if(mark.rich)note.append(...cleanAnnotation(mark.rich).childNodes);else note.textContent=mark.note;card.append(note);
    for(const range of mark.ranges||[]){const quote=document.createElement('blockquote');const highlight=document.createElement('mark');highlight.textContent=range.text;quote.append(highlight);card.append(quote);}
    if(mark.highlight){const p=document.createElement('p');p.textContent='Passage entier surligné';card.append(p);}
    if(target){const link=document.createElement('button');link.type='button';link.textContent='Revenir au passage annoté / modifier';link.onclick=()=>{showLesson(target.course,target.index,{fromNote:key});
      const anchor=readingPassageAnchor(section,paragraph);
      const passage=document.getElementById(anchor);
      if(passage){const controls=passage.nextElementSibling;if(controls?.dataset.passageKey===key)controls.open=true;}
      jumpToStudySection(passage?anchor:document.getElementById('lesson-section-'+section)?'lesson-section-'+section:'lesson-reading');};card.append(link);}
    if(target&&lesson){
      const excerpts=(mark.ranges||[]).map(r=>r.text).filter(t=>typeof t==='string'&&t.trim());
      if(mark.highlight&&typeof lesson.sections[section]?.[1]==='string'){
        const excerpt=lesson.sections[section][1].split('\n\n')[paragraph];
        if(excerpt?.trim())excerpts.push(excerpt);
      }
      for(const excerpt of [...new Set(excerpts)]){
        const create=document.createElement('button');create.type='button';create.textContent='Créer une carte depuis ce surlignage';card.append(create);
        create.onclick=()=>{
          if(create.disabled)return;
          const question=prompt('Formule une question sur ce passage');if(!question?.trim())return;
          const answer=prompt('Réponse à mémoriser (modifiable)',excerpt);if(!answer?.trim())return;
          try{const cards=ActiveNotebook.create(S.activeCards||[],{courseKey:target.course.key,lessonId:lesson.id,sourceNote:key,prompt:question,answer},crypto.randomUUID(),localStudyDate());if(auditSave({activeCards:cards})){create.textContent='Carte enregistrée';create.disabled=true;}}catch(err){alert(err.message);}
        };
      }
    }
    const edit=document.createElement('button');edit.type='button';edit.textContent='Modifier ici';card.append(edit);
    edit.onclick=()=>{
      if(card.querySelector('.annotation-editor'))return;
      const editor=document.createElement('div');editor.className='annotation-editor';editor.contentEditable='true';editor.setAttribute('role','textbox');editor.setAttribute('aria-label','Annotation');
      editor.append(...[...note.childNodes].map(n=>n.cloneNode(true)));
      editor.setAttribute('aria-multiline','true');
      bindAnnotationTextIngress(editor);
      const toolbar=document.createElement('div');toolbar.className='annotation-toolbar';toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Mise en forme de l’annotation');
      for(const [label,cmd] of [['Gras','bold'],['Italique','italic'],['Surligner','highlight']]){
        const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.format=cmd;toolbar.append(b);
      }
      const status=document.createElement('p');status.setAttribute('role','status');
      bindAnnotationFormatting(editor,toolbar,status);
      const commit=document.createElement('button');commit.textContent='Enregistrer';commit.type='button';
      const cancel=document.createElement('button');cancel.textContent='Annuler';cancel.type='button';
      const form=document.createElement('div');form.append(toolbar,editor,commit,cancel,status);card.append(form);edit.hidden=true;editor.focus();
      cancel.onclick=()=>{form.remove();edit.hidden=false;};
      commit.onclick=()=>{const clean=cleanAnnotation(editor.innerHTML);const plain=editor.innerText;if(plain.length>10000||clean.innerHTML.length>40000){status.textContent='L’annotation est trop longue.';return;}
        const current=S.readingTools.marks[key];const next={...current,note:plain,rich:clean.innerHTML,createdAt:current.createdAt||null,updatedAt:new Date().toISOString()};
        if(auditSave({readingTools:{...S.readingTools,marks:{...S.readingTools.marks,[key]:next}}}))showNotebook();
      };
    };
    list.append(card);
  }
  panel.querySelector('input').oninput=event=>{const query=event.target.value.toLocaleLowerCase('fr');for(const card of list.children)card.hidden=!card.textContent.toLocaleLowerCase('fr').includes(query);};
}

function updatedNoteDates(key){
 const now=new Date().toISOString();const old=S.noteDates?.[key];
 return {...S.noteDates,[key]:{createdAt:old?.createdAt||(Object.hasOwn(S.notes,key)?null:now),updatedAt:now}};
}
function unifyNotebookTimeline(){
 const list=v.querySelector('#notebook-entries');
 const passages=v.querySelector('[data-passage-list]');
 const panel=passages.parentElement;
 for(const card of list.children){
  const dates=S.noteDates?.[card.dataset.noteKey];
  card.dataset.date=dates?.updatedAt||dates?.createdAt||'';
  const date=document.createElement('p');date.textContent=dates?.createdAt?'Créée le '+new Date(dates.createdAt).toLocaleString('fr-FR'):'Date d’origine inconnue';
  if(dates?.updatedAt)date.textContent+=' · Modifiée le '+new Date(dates.updatedAt).toLocaleString('fr-FR');
  card.querySelector('h3').after(date);
 }
 for(const card of [...passages.children])list.append(card);
 panel.remove();
 const cards=[...list.children].sort((a,b)=>(b.dataset.date||'').localeCompare(a.dataset.date||''));
 list.append(...cards);
}

function validNoteDates(value){
 return value===undefined||Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.values(value).every(d=>d&&typeof d==='object'&&['createdAt','updatedAt'].every(k=>d[k]===null||typeof d[k]==='string'&&Number.isFinite(Date.parse(d[k])))));
}
