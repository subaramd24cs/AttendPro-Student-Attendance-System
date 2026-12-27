document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('attendanceRows'))return;
 const date=document.getElementById('attendanceDate'),cls=document.getElementById('attendanceClass'),sec=document.getElementById('attendanceSection');
 date.value=isoToday();for(let i=1;i<=10;i++)cls.insertAdjacentHTML('beforeend',`<option>${i}</option>`);
 function load(){
  const d=AP.get(),students=d.students.filter(s=>s.class===cls.value&&s.section===sec.value);
  document.getElementById('registerTitle').textContent=`Class ${cls.value}-${sec.value} · ${formatDate(date.value)}`;
  document.getElementById('attendanceRows').innerHTML=students.map(s=>{
   const r=d.attendance.find(a=>a.date===date.value&&a.studentId===s.id);
   return `<tr data-id="${s.id}"><td><strong>${esc(s.name)}</strong><br><small>${esc(s.id)}</small></td><td>${esc(s.roll)}</td><td><select class="attendance-status">${['Present','Absent','Late','Leave','Holiday'].map(x=>`<option ${r?.status===x?'selected':''} ${!r&&x==='Present'?'selected':''}>${x}</option>`).join('')}</select></td></tr>`
  }).join('')||'<tr><td colspan="3"><div class="empty-state">No students in this class and section</div></td></tr>';summarize();
 }
 function summarize(){const vals=[...document.querySelectorAll('.attendance-status')].map(x=>x.value);const counts={};vals.forEach(v=>counts[v]=(counts[v]||0)+1);document.getElementById('attendanceSummary').textContent=Object.entries(counts).map(([k,v])=>`${k}: ${v}`).join(' · ')||'No records'}
 document.getElementById('attendanceRows').addEventListener('change',summarize);
 document.getElementById('loadAttendance').onclick=load;date.onchange=load;cls.onchange=load;sec.onchange=load;
 document.getElementById('markAllPresent').onclick=()=>{document.querySelectorAll('.attendance-status').forEach(s=>s.value='Present');summarize()};
 document.getElementById('saveAttendance').onclick=()=>{
  const d=AP.get(),rows=[...document.querySelectorAll('#attendanceRows tr[data-id]')];let saved=0;
  rows.forEach(tr=>{const sid=tr.dataset.id,status=tr.querySelector('select').value;const i=d.attendance.findIndex(a=>a.date===date.value&&a.studentId===sid);const obj={id:'ATT-'+date.value+'-'+sid,date:date.value,studentId:sid,status,sample:false};if(i>=0)d.attendance[i]=obj;else d.attendance.push(obj);saved++});
  AP.set(d);d.activities=[{text:`Attendance saved for ${saved} students`,time:'Just now',icon:'fa-check'},...(d.activities||[])];AP.set(d);toast(`Attendance saved for ${saved} students`);
 };
 load();
});
