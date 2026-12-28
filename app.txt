const KEY = "tdr-hotel-alert-searches-v1";
const form = document.getElementById("searchForm");
const list = document.getElementById("savedList");
const count = document.getElementById("count");
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().slice(0,10);

function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}}
function save(items){localStorage.setItem(KEY,JSON.stringify(items));render()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const items=load(); count.textContent=items.length+"件";
 if(!items.length){list.innerHTML='<p class="empty">まだ条件が保存されていません。</p>';return}
 list.innerHTML=items.map((x,i)=>`<article class="saved-item">
 <strong>${esc(x.hotel)}</strong>
 <p>チェックイン：${esc(x.date)} ／ ${x.nights}泊<br>人数：大人${x.adults}名・子ども${x.children}名</p>
 <div class="actions"><button class="check" data-open="${i}">公式サイトで確認 ↗</button><button class="delete" data-delete="${i}">削除</button></div>
 </article>`).join("");
}
form.addEventListener("submit",e=>{
 e.preventDefault();
 const item={hotel:document.getElementById("hotel").value,date:dateInput.value,nights:+document.getElementById("nights").value,adults:+document.getElementById("adults").value,children:+document.getElementById("children").value};
 const items=load();items.unshift(item);save(items);form.reset();document.getElementById("nights").value=1;document.getElementById("adults").value=2;document.getElementById("children").value=0;
});
list.addEventListener("click",e=>{
 const open=e.target.closest("[data-open]");const del=e.target.closest("[data-delete]");
 if(open){window.open("https://reserve.tokyodisneyresort.jp/","_blank","noopener");}
 if(del){const items=load();items.splice(+del.dataset.delete,1);save(items);}
});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
render();
