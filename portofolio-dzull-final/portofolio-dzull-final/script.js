/* Tab navigation */
const tabs = document.querySelectorAll('.tab-btn');
const panes = document.querySelectorAll('.tab-pane');

tabs.forEach(t => t.addEventListener('click', ()=>{
  tabs.forEach(x=>x.classList.remove('active'));
  panes.forEach(p=>p.classList.remove('active'));
  t.classList.add('active');
  document.getElementById(t.dataset.tab).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}));

/* Certificate modal & preview */
const certItems = document.querySelectorAll('.cert-item');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');

certItems.forEach(ci=>ci.addEventListener('click',()=>{
  const src = ci.dataset.src;
  const title = ci.dataset.title || 'Preview';
  modalTitle.textContent = title;
  modalBody.innerHTML = '';
  // if src is a PDF in assets, embed with object tag for viewer; otherwise open link in iframe
  if(src && src.endsWith('.pdf')){
    const obj = document.createElement('object');
    obj.data = src;
    obj.type = 'application/pdf';
    obj.width = '100%';
    obj.height = '100%';
    modalBody.appendChild(obj);
  } else {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.style.border = '0';
    modalBody.appendChild(iframe);
  }
  modal.classList.remove('hidden');
}));

modalClose.addEventListener('click', ()=>{ modal.classList.add('hidden'); modalBody.innerHTML=''; });
window.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ modal.classList.add('hidden'); modalBody.innerHTML=''; } });

// make cert-items accessible via keyboard
certItems.forEach(ci=>{ ci.tabIndex = 0; ci.addEventListener('keydown', (e)=>{ if(e.key==='Enter') ci.click(); }) });
