'use strict';
const $ = id => document.getElementById(id);
const paths = {
  plus:'M12 4v16M4 12h16', x:'m6 6 12 12M6 18 18 6',down:'m6 9 6 6 6-6',
  check:'m5 12 4.5 4.5L19 7',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.3 5 5',
  settings:'M9.5 4 10 2h4l.5 2 2 .9 2-.8 2.6 3.6-1.4 1.8.4 2.1 1.9 1.1-1.1 4.1-2.3.1-1.6 1.6.1 2.1-4 1.3-1.2-1.9-2.2-.4-1.8 1.5-3.5-2.6.8-2.1-1-2.1-2.1-.4V10l2.1-.6 1-2-.7-2 3.4-2.6L9.5 4ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
  list:'M10 6h11M10 12h11M10 18h11M2 5.5l1.6 1.6L6.5 4M2 11.5l1.6 1.6L6.5 10M2 17.5l1.6 1.6L6.5 16',
  bulb:'M9 16c0-2.7-4-3.4-4-8A7 7 0 0 1 19 8c0 4.6-4 5.3-4 8ZM9.5 19h5M11 22h2M9.5 8 12 10.5 14.5 8M12 11v4',
  filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',upload:'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
  note:'M5 3h14v13l-5 5H5zM14 21v-5h5M9 8h6M9 12h4'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));

// Each category has its own little illustrated sticker.
const stickers = {
  '여행':['#e4f3ff','<g transform="rotate(6 20 20)"><path fill="#559ef4" d="M4 17 7 14l14 1L30 6q7-5 5 3L25 20l1 14-3 3-5-12-7 5-1 5-2 1-2-6-5-2 2-2 5-1 6-6z"/><path fill="white" d="m8 26 22-20q4-3 5-1 2 2-1 5L11 30 5 31z"/><path fill="#327dd8" d="m27 11 2-2 3 3-2 2z"/></g>'],
  '취미':['#ffebde','<g transform="rotate(-9 20 20)"><rect x="7" y="9" width="6" height="4" rx="1.5" fill="#ae5743"/><rect x="16" y="7" width="13" height="7" rx="2" fill="#ffac69"/><rect x="3" y="11" width="34" height="22" rx="5" fill="#fc8557"/><path fill="#ffb86e" d="M3 18h34v9H3z"/><circle cx="21" cy="22" r="9" fill="#fff7e2"/><circle cx="21" cy="22" r="6.5" fill="#454355"/><circle cx="19" cy="20" r="2.5" fill="#acd7ec"/><circle cx="32" cy="15" r="1.8" fill="white"/></g>'],
  '건강':['#e2f6ec','<path fill="#69bf95" d="M2 31 14 9Q16 6 18 9L31 31Z"/><path fill="#fff" d="M10 16l4-7q2-3 4 0l4 7-5-1-2 3-2-3z"/><path fill="#189975" d="M14 31 25 15q2-3 4 0l10 16Z"/><circle cx="29" cy="7" r="4.5" fill="#ffbc39"/><path d="m16 31 6-3-3-2 6-3" fill="none" stroke="#ffef9f" stroke-width="2"/>'],
  '성장':['#f0eaff','<g transform="rotate(-10 20 20)"><rect x="6" y="5" width="27" height="31" rx="4" fill="#8460d4"/><rect x="8" y="29" width="24" height="5" rx="2.5" fill="white"/><path fill="#ab87f6" d="M11 5h20q3 0 3 3v18q0 3-3 3H11z"/><path fill="#ffe986" d="M23 5v13l3-2 3 2V5z"/><path stroke="white" stroke-width="2" stroke-linecap="round" d="M16 21h9M16 17h4"/></g>'],
  '관계':['#ffe8ef','<g transform="rotate(-9 20 20)"><path fill="#f7638b" d="M20 35C14 30 3 23 3 14 3 4 15 2 20 11 25 2 37 4 37 14 37 23 26 31 20 35"/><path d="M8 14q0-4 4-4" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/></g>'],
  '일상':['#fff4d9','<path fill="#ffbf2d" d="M17 6q3-6 6 0l4 8 8 1q6 1 1 6l-6 5 1 8q1 5-5 2l-6-4-7 4q-5 2-4-3l1-7-6-6q-4-4 1-5l9-1z"/><path fill="none" stroke="#fff8c8" stroke-linecap="round" stroke-width="3" d="m17 15 3-6"/>']
};
const cats=Object.keys(stickers);
const catalog=[
  ['혼자 기차 타고 바다 보러 가기','필름 카메라로 사계절 담기','5km 마라톤 완주하기','한 달에 한 권씩 책 읽기','가족사진 새로 찍기','별이 쏟아지는 밤에 캠핑하기'],
  ['낯선 도시에서 일주일 살아보기','도자기 공방에서 내 그릇 만들기','스키로 중급 코스 내려오기','나만의 작은 앱 출시하기','친구들과 보드게임 모임 열기','한 해의 순간들로 포토북 만들기'],
  ['해외에서 현지 요리 수업 듣기','좋아하는 곡 한 곡 연주하기','해 뜨기 전에 산 정상에 오르기','공부한 내용을 글 10편으로 남기기','부모님과 둘만의 데이트 하기','나에게 편지 써서 연말에 열어보기'],
  ['섬에서 자전거 타고 한 바퀴 돌기','좋아하는 가수의 공연 보러 가기','자유형으로 100m 수영하기','영어로 3분짜리 영상 찍기','친한 친구에게 손편지 보내기','한 달 동안 매일 하늘 사진 찍기'],
  ['여행지에서 일출과 일몰 모두 보기','직접 만든 키링 가방에 달기','한 달 동안 매일 15분 스트레칭하기','처음 맡은 일의 노하우 정리하기','소중한 사람에게 한 상 차려주기','좋아하는 꽃으로 내 방 꾸미기']
].flatMap(group=>group.map((title,i)=>({title,cat:cats[i]})));
function art(cat){
  const [bg,shape]=stickers[cat];
  return `<span class="art" style="background:${bg}"><svg aria-hidden="true" viewBox="0 0 40 40">${shape}</svg></span>`;
}
const escapeText = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const today=()=>{const now=new Date(); return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const key='wishlog.bucket.v1';
const validYear=y=>Number.isInteger(y)&&y>=1900&&y<=2200;
const validDate=d=>typeof d==='string' && (!d || (/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)));
function parse(raw){
  const data=JSON.parse(raw);
  if(data?.version!==1||!validYear(data.year)||!Array.isArray(data.items))throw Error();
  const ids=new Set();
  const items=data.items.map(({id,title,cat,year,note,done})=>{
    if(typeof id!=='string'||!id||id.length>80||ids.has(id)||!validYear(year)||!cats.includes(cat)||typeof title!=='string'||!title.trim()||title.length>120||typeof note!=='string'||note.length>3000||!validDate(done))throw Error();
    ids.add(id);
    return {id,title,year,cat,note,done};
  });
  return {version:1,year:data.year,items};
}
let data={version:1,year:2027,items:[]},locked=false;
function warn(msg){$('warning').hidden=!msg;$('warning').textContent=msg}
try{
  const saved=localStorage.getItem(key);
  if(saved!==null)data=parse(saved);
}catch{
  locked=true;warn('저장된 목록을 열 수 없어요. 현재 변경은 임시로만 유지돼요. 설정에서 백업해 주세요.');
}
const current=()=>data.items.filter(t=>t.year===data.year);
let showingIdeas=!current().length,category='전체',status='전체',order='최신순',timer;
function toast(message,label,callback){
  clearTimeout(timer);
  $('message').textContent=message;$('action').hidden=!label;$('action').textContent=label||'';
  $('action').onclick=()=>{$('notice').hidden=true;callback?.()};
  $('notice').hidden=false;
  timer=setTimeout(()=>$('notice').hidden=true,label?5000:2400);
}
function save(){
  if(!locked){
    try{localStorage.setItem(key,JSON.stringify(data));warn('')}
    catch{warn('이 브라우저에 저장하지 못했어요. 페이지를 닫기 전에 설정에서 백업해 주세요.')}
  }
  render();
}
function resetFilters(){
  category='전체';status='전체';order='최신순';$('chips').scrollLeft=0;
  $('finder').hidden=true;$('query').value='';$('search').setAttribute('aria-expanded','false');
}
function view(ideas){
  showingIdeas=ideas;resetFilters();render();window.scrollTo(0,0);
}
function render(){
  const items=current(),completed=items.filter(t=>t.done).length;
  const percent=items.length?Math.round(100*completed/items.length):0;
  $('year').firstElementChild.textContent=data.year+'년';
  $('year').setAttribute('aria-label',data.year+'년, 연도 선택');
  $('stats').textContent=completed+' / '+items.length+' 달성';
  $('percent').textContent=percent+'%';document.querySelector('progress').value=percent;
  $('count').textContent=items.length;
  $('mine').setAttribute('aria-pressed',!showingIdeas);
  $('ideas').setAttribute('aria-pressed',showingIdeas);
  $('filter').hidden=showingIdeas;
  $('reset').hidden=showingIdeas||(status==='전체'&&order==='최신순');
  $('reset').innerHTML=[status,order].join(' / ')+icon('x');
  for(const chip of $('chips').children)chip.setAttribute('aria-pressed',chip.textContent===category);
  const q=$('query').value.toLocaleLowerCase().trim();
  const rows=$('rows');rows.replaceChildren();
  const source=showingIdeas?catalog:items;
  const filtered=source.filter(t=>(category==='전체'||t.cat===category)&&
    (showingIdeas||status==='전체'||Boolean(t.done)===(status==='달성'))&&
    [t.title,t.cat,t.note||''].some(v=>v.toLocaleLowerCase().includes(q)));
  if(!showingIdeas){
    if(order==='가나다순')filtered.sort((a,b)=>a.title.localeCompare(b.title,'ko'));
    if(order==='미달성 먼저')filtered.sort((a,b)=>Number(!!a.done)-Number(!!b.done));
    if(order==='달성일순')filtered.sort((a,b)=>b.done.localeCompare(a.done));
  }
  if(!filtered.length){
    const empty=document.createElement('div');empty.className='empty';
    const blank=!showingIdeas&&!items.length&&!q;
    empty.innerHTML=blank?'이 해의 첫 번째 목표를 정해 보세요.<button>아이디어 둘러보기</button>':'조건에 맞는 항목이 없어요.<button>전체 보기</button>';
    empty.lastElementChild.onclick=()=>view(blank||showingIdeas);rows.append(empty);return;
  }
  const added=new Map(items.map(t=>[t.cat+'|'+t.title,t]));
  for(const t of filtered){
    const existing=showingIdeas?added.get(t.cat+'|'+t.title):t;
    const on=showingIdeas?!!existing:!!t.done;
    const row=document.createElement('div');
    row.className='row'+(t.done?' done':'');
    const meta=t.cat+(t.done?'　'+t.done.replaceAll('-','.')+' 달성':'')+(t.note?icon('note'):'');
    row.innerHTML=`<button class="item">${art(t.cat)}<span class="copy"><strong>${escapeText(t.title)}</strong><small>${meta}</small></span></button>
    <button class="end ${on?'on ':''}${showingIdeas?'':'check'}"><span>${on?icon('check'):showingIdeas?icon('plus'):''}</span></button>`;
    const [body,end]=row.children;
    body.onclick=()=>editor(existing||t);
    end.setAttribute('aria-label',t.title+' '+(showingIdeas?(on?'목록에 추가됨, 수정':'추가'):(on?'달성 취소':'달성하기')));
    if(!showingIdeas)end.setAttribute('aria-pressed',on);
    end.onclick=()=>{
      if(showingIdeas){
        if(existing)return editor(existing);
        data.items.unshift({...t,id:crypto.randomUUID(),year:data.year,note:'',done:''});
        save();toast('내 목록에 추가했어요','목록 보기',()=>view(false));
      }else{
        t.done=on?'':today();save();
        toast(on?'진행 중으로 바꿨어요':items.every(o=>o.done)?'올해의 목표를 모두 이뤘어요! 🎉':'목표 달성! 축하해요 🎉');
      }
    };
    rows.append(row);
  }
}

const sheet=$('sheet');
function openSheet(title,html){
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
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
};
function years(){
  const y=new Date().getFullYear();
  return [...new Set([...Array.from({length:12},(_,i)=>y-2+i),data.year,...data.items.map(t=>t.year)])].sort((a,b)=>a-b);
}
function options(values,active,suffix=''){
  return values.map(v=>`<option value="${v}" ${active===v?'selected':''}>${v}${suffix}</option>`).join('');
}
function chooseYear(year){
  data.year=year;sheet.close();view(!current().length);save();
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
  $('name').oninput=()=>$('name').setCustomValidity('');
  if(!t.title)$('name').focus();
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
    if(duplicate){$('error').textContent='같은 연도와 카테고리에 이미 있는 목표예요.';$('error').hidden=false;return}
    if(editing)Object.assign(t,item);else data.items.unshift(item);
    const moved=item.year!==data.year;
    data.year=item.year;sheet.close();
    if(!editing||moved||showingIdeas)view(false);
    save();toast(moved?item.year+'년 목록에 저장했어요':editing?'변경 사항을 저장했어요':'내 목록에 추가했어요');
  };
}
$('add').onclick=()=>editor();
$('mine').onclick=()=>view(false);$('ideas').onclick=()=>view(true);
for(const cat of ['전체',...cats]){
  const btn=document.createElement('button');btn.textContent=cat;
  btn.onclick=()=>{category=cat;render();$('chips').scrollLeft=btn.offsetLeft-$('chips').offsetLeft-18};
  $('chips').append(btn);
}
$('search').onclick=()=>{
  if(!$('finder').hidden)return $('cancel').click();
  $('finder').hidden=false;$('search').setAttribute('aria-expanded','true');
  $('query').focus();
};
$('query').oninput=render;
$('cancel').onclick=()=>{$('finder').hidden=true;$('query').value='';$('search').setAttribute('aria-expanded','false');render()};
$('reset').onclick=()=>{status='전체';order='최신순';render()};
$('filter').onclick=()=>{
  openSheet('필터와 정렬','<div class="label">진행 상태</div><div class="options" id="state"></div><div class="label">정렬 기준</div><div class="options" id="sort"></div><button id="apply" class="primary">적용하기</button>');
  function group(id,list,selected){
    for(const s of list){
      const b=document.createElement('button');
      b.textContent=s;b.setAttribute('aria-pressed',s===selected);
      b.onclick=()=>{for(const other of $(id).children)other.setAttribute('aria-pressed',other===b)};
      $(id).append(b);
    }
    return ()=>$(id).querySelector('[aria-pressed=true]').textContent;
  }
  const getStatus=group('state',['전체','진행 중','달성'],status);
  const getOrder=group('sort',['최신순','미달성 먼저','달성일순','가나다순'],order);
  $('apply').onclick=()=>{status=getStatus();order=getOrder();sheet.close();render()};
};
$('settings').onclick=()=>{
  openSheet('설정 및 백업',`<p>목록은 이 기기의 현재 브라우저에만 저장돼요. 브라우저 데이터를 지우거나 다른 기기로 옮기기 전에 백업해 주세요.</p>
    <button class="menu" id="download">${icon('download')}모든 연도 백업하기</button>
    <button class="menu" id="upload">${icon('upload')}백업 파일 불러오기</button>
    <input type="file" id="file" accept=".json,application/json" hidden>
    <p id="loadError" class="warning" role="alert" hidden></p>
    <p class="note">아이폰에서는 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택해 앱처럼 열 수 있어요. 홈 화면에서 기존 목록이 보이지 않으면 백업 파일을 불러오세요.</p>`);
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
    openSheet('목록 복원',`<p>모든 연도의 기존 목표 ${data.items.length}개를 백업 파일의 목표 ${backup.items.length}개로 교체해요. 현재 목록을 따로 보관하려면 먼저 백업해 주세요.</p><button class="primary danger" id="restore">교체하고 복원하기</button><button class="danger" id="back">취소</button>`);
    $('back').onclick=()=>$('settings').click();
    $('restore').onclick=()=>{data=backup;locked=false;sheet.close();view(!current().length);save();toast('백업을 불러왔어요')};
  };
};
window.addEventListener('storage',e=>{
  if(e.key!==key&&e.key!==null)return;
  if(sheet.open)sheet.close();
  location.reload();
});
render();
