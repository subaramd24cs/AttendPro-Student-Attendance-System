document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('studentRows'))return;
 let page=1,size=10;
 const d=()=>AP.get();
 const classFilter=document.getElementById('classFilter');
 for(let i=1;i<=10;i++)classFilter.insertAdjacentHTML('beforeend',`<option value="${i}">Class ${i}</option>`);
 function render(){
  const q=document.getElementById('studentSearch').value.toLower(),cf=classFilter.value,sf=document.getElementById('sectionFilter').value;
  let rows=d().students.filter(s=>(!cf||s.class===cf)&&(!sf||s.section===sf)&&(!q||`${s.name} ${s.id} ${s.roll}`.toLowerCase().includes(q)));
  document.getElementById('studentCount').textContent=`${rows.length} records · Sample demo data`;
  const pages=Math.ceil(rows.length/size)||1;if(page>pages)page=pages;const start=(page-1)*size;rows=rows.slice(start,start+size);
  document.getElementById('studentRows').innerHTML=rows.map(s=>`<tr><td>${esc(s.id)}</td><td><strong>${esc(s.name)}</strong></td><td>${esc(s.roll)}</td><td>Class ${esc(s.class)}-${esc(s.section)}</td><td>${esc(s.parentName)}</td><td>${esc(s.parentPhone)}</td><td><button class="btn secondary" onclick="studentView('${s.id}')"><i class="fa-solid fa-eye"></i></button> <button class="btn secondary" onclick="studentEdit('${s.id}')"><i class="fa-solid fa-pen"></i></button> <button class="btn danger" onclick="studentDelete('${s.id}')"><i class="fa-solid fa-trash"></i></button></td></tr>`).join('')||'<tr><td colspan="7"><div class="empty-state">No students match filters</div></td></tr>';
  document.getElementById('studentPagination').innerHTML=Array.from({length:pages},(_,i)=>`<button class="${i+1===page?'active':''}" onclick="studentPage(${i+1})">${i+1}</button>`).join('');
 }
 window.studentPage=n=>{page=n;render()};
 ['studentSearch','classFilter','sectionFilter'].forEach(id=>document.getElementById(id).oninput=render);
 document.getElementById('sectionFilter').onchange=render;
 function modal(student=null){
  const s=student||{id:'',name:'',roll:'',class:'1',section:'A',parentName:'',parentPhone:'',address:''};
  document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="studentModal"><div class="modal"><div class="modal-header"><h3>${student?'Edit':'Add'} Student</h3><button class="icon-btn" onclick="this.closest('.modal-backdrop').remove()">×</button></div><form id="studentForm"><div class="modal-body"><div class="form-grid"><label>Name<input name="name" value="${esc(s.name)}" required></label><label>Roll Number<input name="roll" value="${esc(s.roll)}" required></label><label>Class<select name="class">${[1,2,3,4,5,6,7,8,9,10].map(c=>`<option ${s.class==c?'selected':''}>${c}</option>`).join('')}</select></label><label>Section<select name="section">${['A','B','C'].map(x=>`<option ${s.section===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Parent Name<input name="parentName" value="${esc(s.parentName)}" required></label><label>Parent Phone<input name="parentPhone" pattern="[0-9]{10}" value="${esc(s.parentPhone)}" required></label><label style="grid-column:1/-1">Address<textarea name="address" required>${esc(s.address)}</textarea></label></div></div><div class="modal-footer"><button type="button" class="btn secondary" onclick="this.closest('.modal-backdrop').remove()">Cancel</button><button class="btn primary">Save Student</button></div></form></div></div>`);
  document.getElementById('studentForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),data=d();
   if(!student&&data.students.some(x=>x.roll===f.get('roll')&&x.class===f.get('class')&&x.section===f.get('section'))){toast('A student with this roll number already exists in the class','error');return}
   const obj={id:student?.id||'STU'+String(Date.now()).slice(-6),name:f.get('name'),roll:f.get('roll'),class:f.get('class'),section:f.get('section'),parentName:f.get('parentName'),parentPhone:f.get('parentPhone'),address:f.get('address'),sample:false};
   if(student)Object.assign(student,obj);else data.students.push(obj);AP.set(data);document.getElementById('studentModal').remove();toast(student?'Student updated':'Student added');render();
  };
 }
 document.getElementById('addStudent').onclick=()=>modal();
 window.studentEdit=id=>modal(d().students.find(s=>s.id===id));
 window.studentView=id=>{const s=d().students.find(x=>x.id===id);document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="viewModal"><div class="modal"><div class="modal-header"><h3>Student Profile</h3><button class="icon-btn" onclick="this.closest('.modal-backdrop').remove()">×</button></div><div class="modal-body"><p><strong>${esc(s.name)}</strong> · ${esc(s.id)}</p><p>Class ${esc(s.class)}-${esc(s.section)} · Roll ${esc(s.roll)}</p><p>Parent: ${esc(s.parentName)} (${esc(s.parentPhone)})</p><p>Address: ${esc(s.address)}</p></div></div></div>`)}
 window.studentDelete=id=>{if(!confirmAction('Delete this student and their attendance records?'))return;const data=d();data.students=data.students.filter(s=>s.id!==id);data.attendance=data.attendance.filter(a=>a.studentId!==id);AP.set(data);toast('Student deleted');render()};
 render();
});
