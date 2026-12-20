document.addEventListener('DOMContentLoaded',function(){
 const tabs=Array.from(document.querySelectorAll('.category-tab[data-panel]'));
 const panels=Array.from(document.querySelectorAll('.app-panel'));
 const search=document.getElementById('searchBox');
 const noResults=document.getElementById('noResults');
 function activate(panelId){
  tabs.forEach(t=>{const active=t.dataset.panel===panelId;t.classList.toggle('active',active);t.setAttribute('aria-selected',active?'true':'false')});
  panels.forEach(p=>{const active=p.id===panelId;p.hidden=!active;p.classList.toggle('active-panel',active)});
  if(search){search.value='';filterRows('')}
 }
 tabs.forEach(t=>t.addEventListener('click',()=>activate(t.dataset.panel)));
 function filterRows(q){
  const panel=document.querySelector('.app-panel.active-panel');
  let shown=0;
  if(panel){panel.querySelectorAll('.app-row').forEach(row=>{const match=(row.dataset.search||row.textContent).toLowerCase().includes(q);row.hidden=!match;if(match)shown++})}
  if(noResults)noResults.hidden=shown!==0;
 }
 if(search)search.addEventListener('input',()=>filterRows(search.value.trim().toLowerCase()));
});
// Share button retained from the original homepage.
function shareWebsite(){
  const url=window.location.href;
  if(navigator.share){
    navigator.share({title:'All Yono Games',text:'Browse the All Yono Games directory',url:url}).catch(function(){});
  }else if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(function(){alert('Website link copied!')}).catch(function(){alert(url)});
  }else{
    alert(url);
  }
}
