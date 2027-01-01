'use strict';
const $ = id => document.getElementById(id);
const paths = {
  plus:'M12 4v16M4 12h16', x:'m6 6 12 12M6 18 18 6',down:'m6 9 6 6 6-6',
  check:'m5 12 4.5 4.5L19 7',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.3 5 5',
  moon:'M20.8 14A9 9 0 0 1 10 3.2a9 9 0 1 0 10.8 10.8Z',
  sun:'M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  settings:'M4 12h.01M12 12h.01M20 12h.01',
  filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',upload:'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
  note:'M5 3h14v13l-5 5H5zM14 21v-5h5M9 8h6M9 12h4'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));

const preference=matchMedia('(prefers-color-scheme: dark)');
let theme='auto';
try{theme=localStorage.getItem('wishlog.theme')||'auto'}catch{}
function setTheme(next){
  theme=next;
  const dark=theme==='auto'?preference.matches:theme==='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  const bar=document.querySelector('meta[name="theme-color"]');
  if(bar)bar.content=dark?'#101010':'#ffffff';
  document.querySelectorAll('.theme').forEach(btn=>{
    btn.innerHTML=icon(dark?'sun':'moon');
    btn.setAttribute('aria-label',dark?'라이트 모드':'다크 모드');
    btn.onclick=()=>setTheme(dark?'light':'dark');
  });
  try{localStorage.setItem('wishlog.theme',theme)}catch{}
}
preference.addEventListener('change',()=>{if(theme==='auto')setTheme('auto')});
setTheme(theme);

const cats=['여행','도전','언어','악기','창작','취미','운동','건강','성장','커리어','자격증','자산','나눔','가족','관계','일상'];
const rules=[
  ['나눔',/플로깅|기부|후원|봉사|헌혈|재능기부/],
  ['언어',/외국어|영어|영문법|일본어|러시아어|스페인어|중국어|독일어|불어회화|프랑스어|이탈리아어|포르투갈어|베트남어|외국인과대화|토익|토플|오픽|회화|어학|jlpt|toeic|toefl|opic|ielts|hsk|jpt/i],
  ['자격증',/자격증|기사취득|기능사|면허|자격시험|정보처리기사|컴활|sqld|adsp|cfa/i],
  ['가족',/부모님|가족|엄마|아빠|동생|할머니|할아버지/],
  ['악기',/바이올린|드럼|기타(배우|연주|치기|레슨|독학|연습)|악기|베이스기타|피아노|첼로|우쿨렐레|플루트|플룻|색소폰/],
  ['커리어',/이직|포트폴리오|커리어|승진|입사|취업|직무|회사에서|업무/],
  ['자산',/내집|청약|집마련|보증금|부동산|모으기|저축|재테크|적금|목돈|투자하기|자가마련/],
  ['창작',/출간|출판|책내기|책쓰기|소설쓰기|집필|책만들기|게임.*(만들|개발|출시)|앱(만들|개발|출시)|작곡|전시회열기|단편영화/],
  ['도전',/사격|패러글라이딩|열기구|스카이다이빙|번지점프|등반|정상정복|국토대장정|도전|완주/],
  ['여행',/여행|유럽|해외|일주|한달살기|배낭여행|항공권|캠핑/],
  ['건강',/다이어트|수면|감량|건강|식습관|검진|체중/],
  ['운동',/수영|헬스|러닝|달리기|조깅|요가|필라테스|스키|등산|테니스|자전거|운동/],
  ['관계',/친구|연애|데이트|동료/],
  ['취미',/그림|도예|공방|베이킹|뜨개질|공연|덕질|보드게임/],
  ['성장',/독서|공부|책읽|수강|배우기/]
];
function recommend(title){
  const text=title.replace(/\s+/g,'');
  return rules.find(([,pattern])=>pattern.test(text))?.[0];
}
const cloud=document.body.classList.contains('private');
// Keep old cover references in a backup without displaying or requesting thumbnails.
const validPhoto=n=>Number.isInteger(n)&&n>=0&&n<30;
const escapeText = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const today=()=>{const now=new Date(); return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const key='wishlog.bucket.v1';
const validYear=y=>Number.isInteger(y)&&y>=1900&&y<=2200;
const validDate=d=>typeof d==='string' && (!d || (/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)));
function parse(raw){
  const data=JSON.parse(raw);
  if(data?.version!==1||!validYear(data.year)||!Array.isArray(data.items))throw Error();
  const ids=new Set();
  const items=data.items.map(({id,title,cat,year,note,done,photo})=>{
    if(typeof id!=='string'||!id||id.length>80||ids.has(id)||!validYear(year)||!cats.includes(cat)||typeof title!=='string'||!title.trim()||title.length>120||typeof note!=='string'||note.length>3000||!validDate(done))throw Error();
    ids.add(id);
    return {id,title,year,cat,note,done,photo:validPhoto(photo)?photo:undefined};
  });
  return {version:1,year:data.year,items};
}
let data={version:1,year:2027,items:[]},locked=false;
function warn(msg){$('warning').hidden=!msg;$('warning').textContent=msg}
if(!cloud){
  try{
    const saved=localStorage.getItem(key);
    if(saved!==null)data=parse(saved);
  }catch{
    locked=true;warn('저장된 목록을 열 수 없어요. 변경 내용은 임시로만 유지돼요. 먼저 백업해 주세요.');
  }
}
const current=()=>data.items.filter(t=>t.year===data.year);
let category='전체',status='전체',order='최신순',timer;
function toast(message,label,callback){
  clearTimeout(timer);
  $('message').textContent=message;$('action').hidden=!label;$('action').textContent=label||'';
  $('action').onclick=()=>{$('notice').hidden=true;callback?.()};
  $('notice').hidden=false;
  timer=setTimeout(()=>$('notice').hidden=true,label?5000:2400);
}
function save(){
  if(cloud){enqueue()}else if(!locked){
    try{localStorage.setItem(key,JSON.stringify(data));warn('')}
    catch{warn('이 브라우저에 저장하지 못했어요. 페이지를 닫기 전에 설정에서 백업해 주세요.')}
  }
  render();
}
function resetFilters(){
  category='전체';status='전체';order='최신순';
  $('finder').hidden=true;$('query').value='';$('search').setAttribute('aria-expanded','false');
}
function view(){
  resetFilters();render();window.scrollTo(0,0);
}
function render(){
  const items=current(),completed=items.filter(t=>t.done).length;
  const percent=items.length?Math.round(100*completed/items.length):0;
  $('year').firstElementChild.textContent=String(data.year);
  $('year').setAttribute('aria-label',data.year+'년, 연도 선택');
  $('stats').textContent=items.length ? completed+' / '+items.length+' 달성' : '달성률';
  $('percent').textContent=percent+'%';document.querySelector('progress').value=percent;
  $('count').textContent=items.length;
  const filters=[];
  if(category!=='전체')filters.push(category);
  if(status!=='전체')filters.push(status);
  if(order!=='최신순')filters.push(order);
  $('currentFilter').textContent=filters.length?'필터 '+filters.length:'필터';
  $('filter').setAttribute('aria-label','필터와 정렬');
  $('reset').hidden=!filters.length;
  $('reset').innerHTML=filters.join(' / ')+icon('x');
  $('reset').setAttribute('aria-label',filters.join(', ')+' 필터 초기화');
  const q=$('query').value.toLocaleLowerCase().trim();
  const rows=$('rows');rows.replaceChildren();
  const source=items;
  const filtered=source.filter(t=>(category==='전체'||t.cat===category)&&
    (status==='전체'||Boolean(t.done)===(status==='달성'))&&
    [t.title,t.cat,t.note||''].some(v=>v.toLocaleLowerCase().includes(q)));
  {
    if(order==='가나다순')filtered.sort((a,b)=>a.title.localeCompare(b.title,'ko'));
    if(order==='미달성 먼저')filtered.sort((a,b)=>Number(!!a.done)-Number(!!b.done));
    if(order==='달성일순')filtered.sort((a,b)=>b.done.localeCompare(a.done));
  }
  if(!filtered.length){
    const empty=document.createElement('div');empty.className='empty';
    const blank=!items.length&&!q&&!filters.length;
    empty.innerHTML=blank?'꼭 해보고 싶은 일을 적어보세요.':'조건에 맞는 항목이 없어요.<button>전체 보기</button>';
    if(!blank)empty.lastElementChild.onclick=view;
    rows.append(empty);return;
  }
  for(const [index,t] of filtered.entries()){
    const on=!!t.done;
    const row=document.createElement('div');
    row.className='row'+(t.done?' done':'');
    row.setAttribute('role','listitem');
    const date=t.done?`<time datetime="${t.done}">${t.done.replaceAll('-','.')} 달성</time>`:'';
    row.innerHTML=`<button class="item"><span class="copy"><span class="title">${escapeText(t.title)}${t.note?icon('note'):''}</span>${date}</span><small>${t.cat}</small></button>
      <button class="end${on?' on':''}"><span>${on?icon('check'):''}</span></button>`;
    const [body,end]=row.children;
    body.onclick=()=>editor(t);
    end.setAttribute('aria-label',t.title+' '+(on?'달성 취소':'달성하기'));
    end.setAttribute('aria-pressed',on);
    end.onclick=()=>{
        const focusAfter=document.activeElement===end;
        t.done=on?'':today();save();
        if(focusAfter)(rows.children[Math.min(index,rows.children.length-1)]?.querySelector('.end')||$('filter')).focus({preventScroll:true});
        toast(on?'진행 중으로 바꿨어요':items.every(o=>o.done)?'모든 목표를 이뤘어요!':'목표를 달성했어요.');
    };
    rows.append(row);
  }
}

const sheet=$('sheet');
// A modal is normally positioned against the layout viewport. While typing,
// pin it to the visible area instead, including when WebKit pans the page.
const viewport=window.visualViewport;
const touchUI=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
let fullHeight=0,frame=0,settleTimer,hadKeyboard=false;
function clearTyping(keepDismissed=false){
  sheet.removeAttribute('data-typing');
  sheet.style.removeProperty('--visible-top');
  sheet.style.removeProperty('--visible-height');
  if(!keepDismissed)hadKeyboard=false;
}
function fitSheet(){
  frame=0;
  if(!sheet.open)return;
  const target=document.activeElement;
  const field=sheet.contains(target)&&target.matches('textarea,input:not([type=checkbox])');
  const height=viewport?.height||window.innerHeight;
  const top=Math.max(0,viewport?.offsetTop||0);
  const shrunk=Math.max(fullHeight,window.innerHeight)-height>95;
  if(!field&&!shrunk)fullHeight=height;
  // Some in-app browsers don't report any keyboard resize. Use the top
  // half while focused there, and restore on blur or keyboard dismissal.
  const fallback=touchUI&&field&&!hadKeyboard&&!shrunk;
  if((!shrunk&&!fallback)||(!field&&!sheet.hasAttribute('data-typing'))){
    clearTyping(field&&hadKeyboard);
    return;
  }
  if(shrunk)hadKeyboard=true;
  const form=$('edit')||$('custom');
  if(!form)return;
  const action=$('sheetSubmit');
  action.setAttribute('form',form.id);
  action.textContent=form.id==='custom'?'이동':$('remove')?'저장':'추가';
  const available=fallback?height*.55:height;
  // Leave room for the floating input accessory bar in mobile webviews.
  const gap=Math.min(116,Math.max(12,available-226),available*.30);
  sheet.style.setProperty('--visible-top',Math.round(top)+'px');
  sheet.style.setProperty('--visible-height',Math.floor(available-gap)+'px');
  sheet.setAttribute('data-typing','');
  if(!field)return;
  const box=$('content');
  const area=box.getBoundingClientRect();
  const rect=target.getBoundingClientRect();
  const label=target.labels?.[0]?.getBoundingClientRect();
  const start=label&&rect.bottom-label.top<area.height-16?label.top:rect.top;
  if(start<area.top+6)box.scrollTop+=start-area.top-6;
  else if(rect.bottom>area.bottom-10)box.scrollTop+=rect.bottom-area.bottom+10;
}
function queueFit(){
  if(!sheet.open)return;
  if(!frame)frame=requestAnimationFrame(fitSheet);
  clearTimeout(settleTimer);
  settleTimer=setTimeout(fitSheet,360);
}
sheet.addEventListener('focusin',queueFit);
sheet.addEventListener('focusout',queueFit);
sheet.addEventListener('close',()=>{
  cancelAnimationFrame(frame);frame=0;
  clearTimeout(settleTimer);
  if(!sheet.open)clearTyping();
});
viewport?.addEventListener('resize',queueFit);
viewport?.addEventListener('scroll',queueFit);
window.addEventListener('resize',queueFit);
$('sheetSubmit').addEventListener('pointerdown',event=>event.preventDefault());

function openSheet(title,html){
  clearTyping();
  fullHeight=Math.max(window.innerHeight,viewport?.height||0);

  $('notice').hidden=true;
  $('sheetTitle').textContent=title;
  $('content').innerHTML=html;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
}
$('close').onclick=()=>sheet.close();
sheet.onclick=e=>{
  if(e.target!==sheet)return;
  const r=sheet.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
    if(sheet.hasAttribute('data-typing'))document.activeElement?.blur();
    else sheet.close();
  }
};
function years(){
  const y=new Date().getFullYear();
  return [...new Set([...Array.from({length:12},(_,i)=>y-2+i),data.year,...data.items.map(t=>t.year)])].sort((a,b)=>a-b);
}
function options(values,active,suffix=''){
  return values.map(v=>`<option value="${v}" ${active===v?'selected':''}>${v}${suffix}</option>`).join('');
}
function chooseYear(year){
  data.year=year;sheet.close();view();save();
}
$('year').onclick=()=>{
  const list=years();
  openSheet('연도 선택',`<div class="options years">${list.map(y=>`<button aria-pressed="${y===data.year}">${y}년</button>`).join('')}</div>
    <form id="custom"><label for="otherYear">연도 직접 입력</label><input type="number" id="otherYear" min="1900" max="2200" required inputmode="numeric" placeholder="예) 2040"><button class="primary">이동하기</button></form>`);
  sheet.querySelectorAll('.years button').forEach((btn,i)=>btn.onclick=()=>chooseYear(list[i]));
  $('custom').onsubmit=e=>{e.preventDefault();chooseYear(Number($('otherYear').value))};
};
function editor(t={}){
  const editing=!!t.id;
  const cat=t.cat||(category==='전체'?'일상':category);
  openSheet(editing?'버킷리스트 수정':'새 버킷리스트',`
    <form id="edit">
      <label for="name">하고 싶은 일</label><input id="name" placeholder="예) 제주에서 일주일 살아보기" maxlength="120" required autocomplete="off">
      <div class="split"><div><label for="cat">카테고리</label><select id="cat">${options(cats,cat)}</select></div>
      <div><label for="target">목표 연도</label><select id="target">${options(years(),t.year||data.year,'년')}</select></div></div>
      <label for="memo">메모</label><textarea id="memo" rows="3" placeholder="첫걸음이나 이루고 난 소감을 적어 보세요" maxlength="3000"></textarea>
      <label class="toggle"><input id="done" type="checkbox" ${t.done?'checked':''}>달성했어요</label>
      <div id="dateBox" hidden><label for="date">달성 날짜</label><input type="date" id="date" max="${today()}" min="1900-01-01" value="${t.done||today()}"></div>
      <button class="primary">${editing?'저장하기':'추가하기'}</button>
      ${editing?'<button class="danger" type="button" id="remove">목록에서 삭제</button>':''}
      <p class="warning" role="alert" id="error" hidden></p>
    </form>`);
  $('name').value=t.title||'';$('memo').value=t.note||'';
  const dateToggle=()=>{$('dateBox').hidden=$('date').disabled=!$('done').checked;$('date').required=$('done').checked};
  $('done').onchange=dateToggle;dateToggle();
  let automatic=!editing&&category==='전체';
  $('cat').onchange=()=>{automatic=false};
  $('name').oninput=()=>{
    $('name').setCustomValidity('');
    if(automatic)$('cat').value=recommend($('name').value)||'일상';
  };
  if(!t.title&&!touchUI)$('name').focus({preventScroll:true});
  if(editing)$('remove').onclick=()=>{
    const index=data.items.indexOf(t);
    if(index<0){sheet.close();return}
    data.items.splice(index,1);sheet.close();save();
    toast('목록에서 삭제했어요','되돌리기',()=>{data.items.splice(index,0,t);save()});
  };
  $('edit').onsubmit=e=>{
    e.preventDefault();
    const title=$('name').value.trim();
    if(!title){$('name').setCustomValidity('하고 싶은 일을 입력해 주세요.');$('name').reportValidity();return}
    const item={title,cat:$('cat').value,year:Number($('target').value),note:$('memo').value.trim(),
      done:$('done').checked?$('date').value:'',id:t.id||crypto.randomUUID()};
    const duplicate=data.items.some(o=>o.year===item.year&&o.cat===item.cat&&o.title===title&&o.id!==item.id);
    if(duplicate){
      $('name').setCustomValidity('같은 연도와 카테고리에 이미 있는 목표예요.');
      $('name').reportValidity();
      $('name').setCustomValidity('');return;
    }
    if(editing)Object.assign(t,item);else data.items.unshift(item);
    const moved=item.year!==data.year;
    data.year=item.year;sheet.close();
    if(!editing||moved||category!=='전체'||status!=='전체')view();
    save();toast(moved?item.year+'년 목록에 저장했어요':editing?'변경 사항을 저장했어요':'내 목록에 추가했어요');
  };
}
$('add').onclick=()=>editor();
$('search').onclick=()=>{
  if(!$('finder').hidden)return $('cancel').click();
  $('finder').hidden=false;$('search').setAttribute('aria-expanded','true');
  $('query').focus();$('finder').scrollIntoView({block:'nearest'});
};
$('query').oninput=render;
$('cancel').onclick=()=>{$('finder').hidden=true;$('query').value='';$('search').setAttribute('aria-expanded','false');render()};
$('reset').onclick=()=>{category='전체';status='전체';order='최신순';render()};
$('filter').onclick=()=>{
  const extra=`
    <div class="label">진행 상태</div><div class="options" id="state" role="group" aria-label="진행 상태"></div>
    <div class="label">정렬 기준</div><div class="options" id="sort" role="group" aria-label="정렬 기준"></div>`;
  openSheet('필터와 정렬',`
    <div class="label">카테고리</div><div class="options" id="categories" role="group" aria-label="카테고리"></div>
    ${extra}
    <button id="apply" class="primary">적용하기</button>`);
  function group(id,list,selected){
    for(const s of list){
      const b=document.createElement('button');
      b.textContent=s;b.setAttribute('aria-pressed',s===selected);
      b.onclick=()=>{for(const other of $(id).children)other.setAttribute('aria-pressed',other===b)};
      $(id).append(b);
    }
    return ()=>$(id).querySelector('[aria-pressed=true]').textContent;
  }
  const getCategory=group('categories',['전체',...cats],category);
  const getStatus=group('state',['전체','진행 중','달성'],status);
  const getOrder=group('sort',['최신순','미달성 먼저','달성일순','가나다순'],order);
  $('apply').onclick=()=>{
    category=getCategory();status=getStatus?.()||'전체';order=getOrder?.()||'최신순';
    sheet.close();render();window.scrollTo(0,0);
  };
};
$('settings').onclick=()=>{
  openSheet('설정 및 백업',`<p>${cloud?'같은 Wishlog 계정으로 로그인한 기기에서 목록을 함께 사용할 수 있어요.':'이 목록은 지금 쓰는 브라우저에만 저장돼요. 다른 기기에서도 보려면 로그인해 주세요.'}</p>
    ${cloud?'<button class="menu" id="reload">서버에서 다시 불러오기</button>':'<a class="menu" id="openCloud" target="_blank" rel="noopener noreferrer">로그인 또는 회원가입</a>'}
    <label class="menu">화면 모드<select id="mode">${['auto','light','dark'].map((v,i)=>`<option value="${v}" ${v===theme?'selected':''}>${['기기 설정','라이트','다크'][i]}</option>`).join('')}</select></label>
    ${current().length?'<button class="menu" id="organize">카테고리 정리</button>':''}
    <button class="menu" id="download">${icon('download')}모든 연도 백업하기</button>
    <button class="menu" id="upload">${icon('upload')}백업 파일 불러오기</button>
    <input type="file" id="file" accept=".json,application/json" hidden>
    <p id="loadError" class="warning" role="alert" hidden></p>
    <p class="note">${cloud?'기존 목록을 가져오려면 백업 파일을 선택해 주세요. 같은 연도와 제목은 하나로 합칠 수 있어요.':'기존 기록은 백업한 다음 로그인 버전에서 불러올 수 있어요.'}</p>
    ${cloud?'<button class="menu" id="logout">로그아웃</button>':''}`);
  if($('organize'))$('organize').onclick=organize;
  $('mode').onchange=()=>setTheme($('mode').value);
  if(cloud){
    $('reload').onclick=reloadCloud;
    $('logout').textContent=accountName+' 로그아웃';
    $('logout').onclick=signOut;
  }
  else $('openCloud').href=$('login').href;
  $('download').onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='wishlog-'+today()+'.json';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  $('upload').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const input=e.target,file=input.files[0];
    if(!file)return;
    let backup;
    try{backup=parse(await file.text())}
    catch{
      if(input.isConnected){$('loadError').hidden=false;$('loadError').textContent='Wishlog 백업 파일을 확인해 주세요.';input.value=''}
      return;
    }
    if(!sheet.open||!input.isConnected)return;
    const merged=mergeBackup(data,backup);
    openSheet('목록 가져오기',`<p>현재 ${data.items.length}개, 백업 ${backup.items.length}개예요. 합치면 총 ${merged.items.length}개가 돼요.</p>
      <p class="note">같은 연도와 제목은 현재 분류를 유지하고, 누락된 메모와 달성일은 백업에서 채워요.</p>
      <button class="primary" id="merge">목록 합치기</button>
      <button class="danger" id="replace">백업으로 전체 교체</button>
      <button class="menu" id="back">취소</button>`);
    $('merge').onclick=()=>{data=merged;locked=false;sheet.close();view();save();toast('백업을 합쳤어요')};
    $('replace').onclick=()=>{
      openSheet('전체 교체',`<p>모든 연도의 목록을 백업에 들어 있는 ${backup.items.length}개로 교체할까요? 백업에 없는 목표는 삭제돼요.</p><button class="primary danger" id="restore">교체하기</button>`);
      $('restore').onclick=()=>{data=backup;locked=false;sheet.close();view();save();toast('백업을 불러왔어요')};
    };
    $('back').onclick=()=>$('settings').click();
  };
};
if(!cloud)window.addEventListener('storage',e=>{
  if(e.key!==key&&e.key!==null)return;
  if(sheet.open)sheet.close();
  location.reload();
});

function mergeBackup(base,incoming){
  const merged=JSON.parse(JSON.stringify(base));
  const ids=new Set(merged.items.map(t=>t.id));
  const normalize=t=>t.year+'|'+t.title.normalize('NFC').replace(/\s/g,'').toLowerCase();
  const seen=new Set();
  for(const t of incoming.items){
    const matches=merged.items.filter(a=>!seen.has(a.id)&&normalize(a)===normalize(t));
    const current=matches.find(a=>a.id===t.id)||matches.find(a=>a.cat===t.cat)||matches[0];
    if(current){
      if(!current.note)current.note=t.note;
      if(!current.done)current.done=t.done;
      seen.add(current.id);
    }else{
      const id=ids.has(t.id)?crypto.randomUUID():t.id;
      merged.items.push({...t,id});ids.add(id);seen.add(id);
    }
  }
  return merged;
}

function organize(){
  const proposals=current().map(t=>({t,cat:recommend(t.title),old:t.cat}))
    .filter(r=>r.cat&&r.cat!==r.old);
  if(!proposals.length){
    openSheet('카테고리 정리','<p>새로 추천할 분류가 없어요. 목록에서 제목을 누르면 직접 바꿀 수 있어요.</p>');
    return;
  }
  openSheet('카테고리 정리',`<p>제목을 보고 분류를 추천했어요. 바꿀 항목만 선택해 주세요.</p>
    <label class="toggle"><input type="checkbox" id="all">전체 선택</label>
    <div id="proposals">${proposals.map(r=>`<label class="proposal"><input type="checkbox"><span>${escapeText(r.t.title)}<small>기존 ${r.old}　추천 ${r.cat}</small></span></label>`).join('')}</div>
    <button class="primary" id="accept" disabled>선택한 항목 변경</button>`);
  const boxes=Array.from($('proposals').querySelectorAll('input'));
  const count=()=>{
    const n=boxes.filter(b=>b.checked).length;
    $('all').checked=n===boxes.length;
    $('accept').disabled=!n;
    $('accept').textContent=n?n+'개 변경하기':'선택한 항목 변경';
  };
  $('all').onchange=()=>{boxes.forEach(b=>b.checked=$('all').checked);count()};
  boxes.forEach(b=>b.onchange=count);
  $('accept').onclick=()=>{
    const chosen=proposals.filter((_,i)=>boxes[i].checked);
    chosen.forEach(r=>r.t.cat=r.cat);
    sheet.close();view();save();
    toast('분류를 변경했어요','되돌리기',()=>{chosen.forEach(r=>r.t.cat=r.old);save()});
  };
}
if(!cloud)render();
