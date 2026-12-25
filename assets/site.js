/* ==========================================================
   매장 정보 — 여기만 고치면 페이지 전체에 반영됩니다.
   ========================================================== */
const $=id=>document.getElementById(id);
const SHOP = {
  phone:     "02-765-3329",
  mobile:    "010-5414-5007",   // 문자·전화 접수용 휴대폰
  address:   "서울 종로구 성균관로 25-5",
  direction: "(우)03073 · 혜화역 4번 출구에서 578m, 도보 약 10분",
  email:     "sms0555@hanmail.net",
  hours:     "",   // 예: "평일 09:00 – 20:00 · 토 10:00 – 15:00" (비워 두면 숨김)
  holiday:   "",   // 예: "일요일·공휴일 휴무"
  whUrl:     "https://only.webhard.co.kr/",
  whId:      "young3329",
  whPw:      "3329",
  mapUrl:    "https://place.map.kakao.com/10649232",
  // 카카오톡 채널 채팅 주소 (예: "http://pf.kakao.com/_abcde/chat")
  // 또는 오픈채팅 주소 (예: "https://open.kakao.com/o/sAbCdEf")
  // 비워 두면 카카오톡 버튼이 모두 숨겨집니다.
  kakaoUrl:  "",
  kakaoName: "영진문화사 채널"
};

document.querySelectorAll("[data-k]").forEach(el=>{ const v=SHOP[el.dataset.k]; if(v) el.textContent=v; else el.remove(); });
document.querySelectorAll("[data-kakao-soft]").forEach(a=>{
  if(SHOP.kakaoUrl){a.href=SHOP.kakaoUrl;a.target="_blank";a.rel="noopener"}
  else{a.removeAttribute("href");a.classList.add("pending");const n=a.querySelector("[data-kakao-note]");if(n)n.textContent="카카오톡 채널 준비 중입니다 · 지금은 "+SHOP.mobile+" 문자로 보내 주세요"}
});
if(SHOP.kakaoUrl){ document.querySelectorAll("[data-kakao]").forEach(a=>a.href=SHOP.kakaoUrl); }
else { document.querySelectorAll("[data-kakao],[data-kakao-row]").forEach(el=>el.remove()); document.body.classList.add("no-kakao"); }
const yr=$("yr"); if(yr) yr.textContent=new Date().getFullYear();
if(!SHOP.hours){ const r=document.querySelector('[data-row="hours"]'); r && r.remove(); }
document.querySelectorAll("[data-mobile-tel]").forEach(a=>a.href="tel:"+SHOP.mobile.replace(/\D/g,""));
const telHref="tel:"+SHOP.phone.replace(/[^0-9+]/g,"");
document.querySelectorAll("[data-tel]").forEach(a=>a.href=telHref);
document.querySelectorAll("[data-map]").forEach(a=>a.href=SHOP.mapUrl);
document.querySelectorAll("[data-webhard]").forEach(a=>a.href=SHOP.whUrl);

const toast=$("toast");
function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove("show"),1800)}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}
  catch(e){const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();const ok=document.execCommand("copy");ta.remove();return ok}
}
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{
  if(await copyText(SHOP[b.dataset.copy])){b.textContent="복사됨";b.classList.add("ok");say("복사했습니다");setTimeout(()=>{b.textContent="복사";b.classList.remove("ok")},1500)}
}));

/* ---------- 간편 주문서 (파일 보내기 페이지) ---------- */
if($("order")){
let files=[];
function size(n){return n>1048576?(n/1048576).toFixed(1)+"MB":Math.max(1,Math.round(n/1024))+"KB"}
function safe(s){return (s||"").trim().replace(/[\\/:*?"<>|\s]+/g,"")}
function suggestName(){
  const tel=($("o-tel").value.replace(/\D/g,"").slice(-4))||"연락처";
  return [safe($("o-name").value)||"이름",tel,safe($("o-type").value.split(" ")[0])].join("_");
}
function build(){
  const base=suggestName();
  const L=[
    "[영진문화사 주문서]",
    "이름: "+($("o-name").value||"-"),
    "연락처: "+($("o-tel").value||"-"),
    "작업: "+$("o-type").value,
    "수량/사이즈: "+($("o-qty").value||"-"),
    "제본·후가공: "+$("o-bind").value,
    "찾으실 때: "+($("o-date").value||"-"),
  ];
  if(files.length){L.push("파일("+files.length+"개, 웹하드 업로드):");files.forEach((f,i)=>L.push("  "+(i+1)+". "+base+"_"+f.name+" ("+size(f.size)+")"))}
  else L.push("웹하드 파일 이름: "+base+"_원래파일명");
  if($("o-memo").value.trim())L.push("요청사항: "+$("o-memo").value.trim());
  return L.join("\n");
}
function render(){
  const t=build(); $("preview").textContent=t;
  $("o-mail").href="mailto:"+SHOP.email+"?subject="+encodeURIComponent("[주문] "+($("o-name").value||"")+" "+$("o-type").value)+"&body="+encodeURIComponent(t);
  $("o-sms").href="sms:"+SHOP.mobile.replace(/\D/g,"")+"?body="+encodeURIComponent(t);
  const base=suggestName();
  $("filelist").innerHTML=files.map(f=>'<div><span>'+(base+"_"+f.name).replace(/</g,"&lt;")+'</span><small>'+size(f.size)+'</small></div>').join("");
}
["o-name","o-tel","o-type","o-qty","o-bind","o-date","o-memo"].forEach(id=>$(id).addEventListener("input",render));
$("o-files").addEventListener("change",e=>{files=[...e.target.files];render()});
const drop=$("drop");
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("over")}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("over")}));
drop.addEventListener("drop",e=>{files=[...e.dataTransfer.files];render()});
$("o-kakao") && $("o-kakao").addEventListener("click",()=>{copyText(build()).then(ok=>ok&&say("주문서를 복사했습니다. 카카오톡 채팅창에 붙여넣어 주세요"))});
$("o-copy").addEventListener("click",async()=>{if(await copyText(build()))say("주문서를 복사했습니다. 문자·카톡에 붙여넣으세요")});
render();
}

/* ---------- UI ---------- */
const mn=$("menu"), act=mn&&mn.querySelector(".active");
if(mn&&act&&mn.scrollWidth>mn.clientWidth){ mn.scrollLeft=act.offsetLeft-(mn.clientWidth-act.offsetWidth)/2; }
if(mn){ const fade=()=>mn.classList.toggle("end",mn.scrollLeft+mn.clientWidth>=mn.scrollWidth-4); mn.addEventListener("scroll",fade,{passive:true}); fade(); }
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const hd=document.querySelector("header");
addEventListener("scroll",()=>hd.classList.toggle("scrolled",scrollY>10),{passive:true});
document.querySelectorAll(".menu a").forEach(a=>a.addEventListener("click",()=>$("menu").classList.remove("open")));
