document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('classGrid'))return;
 function render(){
  const d=AP.get();document.getElementById('classGrid').innerHTML=d.classes.map(c=>{
   const count=d.students.filter(s=>s.class===c.name.replace('Class ','')&&s.section===c.section).length;
   return `<div class="card" style="padding:18px"><div style="display:flex;justify-content:space-between"><div class="stat-icon green"><i class="fa-solid fa-school"></i></div><div><button class="icon-btn" onclick="editClass('${c.id}')"><i class="fa-solid fa-pen"></i></button> <button class="icon-btn" onclick="deleteClass('${c.id}')"><i class="fa-solid fa-trash"></i></button></div></div><h3>${esc(c.name)} · ${esc(c.section)}</h3><p style="color:var(--muted)">Teacher: ${esc(c.teacher)}</p><p><strong>${count}</strong> students · Room ${esc(c.room)}</p></div>`
  }).join('');
 }
 function modal(c=null){
  const x=c||{name:'Class 1',section:'A',teacher:'',room:''};
  document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="classModal"><div class="modal"><div class="modal-header"><h3>${c?'Edit':'Create'} Class</h3><button class="icon-btn" onclick="this.closest('.modal-backdrop').remove()">×</button></div><form id="classForm"><div class="modal-body form-grid"><label>Class<select name="name">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option ${x.name===`Class ${n}`?'selected':''}>Class ${n}</option>`).join('')}</select></label><label>Section<select name="section">${['A','B','C'].map(s=>`<option ${x.section===s?'selected':''}>${s}</option>`).join('')}</select></label><label>Class Teacher<input name="teacher" value="${esc(x.teacher)}" required></label><label>Room<input name="room" value="${esc(x.room)}" required></label></div><div class="modal-footer"><button type="button" class="btn secondary" onclick="this.closest('.modal-backdrop').remove()">Cancel</button><button class="btn primary">Save Class</button></div></form></div></div>`);
  document.getElementById('classForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),d=AP.get(),obj={id:c?.id||'CLS-'+Date.now(),name:f.get('name'),section:f.get('section'),teacher:f.get('teacher'),room:f.get('room'),sample:false};if(d.classes.some(x=>x.id!==c?.id&&x.name===obj.name&&x.section===obj.section)){toast('This class and section already exists','error');return}if(c)Object.assign(c,obj);else d.classes.push(obj);AP.set(d);document.getElementById('classModal').remove();toast(c?'Class updated':'Class created');render()};
 }
 document.getElementById('addClass').onclick=()=>modal();
 window.editClass=id=>modal(AP.get().classes.find(c=>c.id===id));
 window.deleteClass=id=>{if(!confirmAction('Delete this class?'))return;const d=AP.get();d.classes=d.classes.filter(c=>c.id!==id);AP.set(d);toast('Class deleted');render()};
 render();
});
