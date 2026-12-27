document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('reportRows'))return;
 const d=AP.get(),date=document.getElementById('reportDate'),cls=document.getElementById('reportClass'),stu=document.getElementById('reportStudent');date.value=isoToday();
 for(let i=1;i<=10;i++)cls.insertAdjacentHTML('beforeend',`<option>${i}</option>`);d.students.forEach(s=>stu.insertAdjacentHTML('beforeend',`<option value="${s.id}">${esc(s.name)} (${s.id})</option>`));
 let current=[];
 function render(){
  const chosen=new Date(date.value+'T00:00:00'),period=document.getElementById('reportPeriod').value;
  current=d.attendance.filter(a=>{
   const ad=new Date(a.date+'T00:00:00'),diff=Math.floor((chosen-ad)/86400000),s=d.students.find(x=>x.id===a.studentId);if(!s)return false;
   let inPeriod=period==='daily'?a.date===date.value:period==='weekly'?diff>=0&&diff<7:period==='monthly'?ad.getMonth()===chosen.getMonth()&&ad.getFullYear()===chosen.getFullYear():ad.getFullYear()===chosen.getFullYear();
   return inPeriod&&(!cls.value||s.class===cls.value)&&(!stu.value||s.id===stu.value);
  });
  document.getElementById('reportRows').innerHTML=current.map(a=>{const s=d.students.find(x=>x.id===a.studentId);return `<tr><td>${formatDate(a.date)}</td><td>${esc(s.name)}</td><td>${esc(s.class)}-${esc(s.section)}</td><td><span class="status-pill status-${a.status.toLowerCase()}">${esc(a.status)}</span></td></tr>`}).join('')||'<tr><td colspan="4"><div class="empty-state">No records for selected filters</div></td></tr>';
 }
 function csv(){const rows=['Date,Student ID,Name,Class,Status',...current.map(a=>{const s=d.students.find(x=>x.id===a.studentId);return [a.date,a.studentId,'"'+s.name+'"',s.class+'-'+s.section,a.status].join(',')})];const blob=new Blob([rows.join('\n')],{type:'text/csv'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='attendpro-report.csv';a.click();URL.revokeObjectURL(u)}
 document.getElementById('generateReport').onclick=render;document.getElementById('exportCsv').onclick=()=>{render();csv();toast('CSV report exported')};
 document.getElementById('exportPdf').onclick=()=>{render();if(!window.jspdf){toast('PDF library unavailable','error');return}const {jsPDF}=window.jspdf,pdf=new jsPDF();pdf.text('AttendPro Attendance Report',14,18);current.slice(0,45).forEach((a,i)=>{const s=d.students.find(x=>x.id===a.studentId);pdf.text(`${i+1}. ${a.date} - ${s.name} - ${a.status}`,14,28+i*5)});pdf.save('attendpro-report.pdf');toast('PDF report exported')};
 render();
});
