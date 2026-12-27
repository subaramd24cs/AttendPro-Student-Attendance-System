document.addEventListener('DOMContentLoaded',()=>{
 if(!document.getElementById('dashboardStats'))return;
 seedData();
 const d=AP.get(),today=isoToday();
 const todayRecords=d.attendance.filter(a=>a.date===today);
 const counts=status=>todayRecords.filter(a=>a.status===status).length;
 const present=counts('Present'),absent=counts('Absent'),late=counts('Late'),leave=counts('Leave');
 const pct=todayRecords.length?Math.round(present/todayRecords.length*100):0;
 const stats=[
  [d.students.length,'Total Students','fa-user-graduate','green'],[d.classes.length,'Total Classes','fa-school','blue'],
  [present,'Present Today','fa-circle-check','green'],[absent,'Absent Today','fa-user-xmark','red'],[late,'Late Today','fa-clock','yellow'],
  [leave,'On Leave','fa-calendar-minus','purple'],[pct+'%',"Today's Attendance",'fa-chart-line','green']
 ];
 document.getElementById('dashboardStats').innerHTML=stats.map(([n,l,i,c])=>`<div class="stat-card"><div class="stat-icon ${c}"><i class="fa-solid ${i}"></i></div><div class="stat-info"><h2>${n}</h2><p>${l}</p></div></div>`).join('');
 document.getElementById('todayDate').textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 document.getElementById('quickAttendance').onclick=()=>location.href='attendance.html';
 document.getElementById('recentActivities').innerHTML=d.activities.map(a=>`<div class="activity-item"><div class="activity-dot"><i class="fa-solid ${a.icon||'fa-check'}"></i></div><div><p>${esc(a.text)}</p><small>${esc(a.time)}</small></div></div>`).join('');
 const absentCounts={};d.attendance.filter(a=>a.status==='Absent').forEach(a=>absentCounts[a.studentId]=(absentCounts[a.studentId]||0)+1);
 const alerts=Object.entries(absentCounts).sort((a,b)=>b[1]-a[1]).slice(0,5);
 document.getElementById('absenteeAlerts').innerHTML=alerts.map(([id,c])=>{const s=d.students.find(x=>x.id===id);return s?`<div class="alert-row"><div class="alert-person"><div class="avatar">${esc(s.name.charAt(0))}</div><div><strong>${esc(s.name)}</strong><br><small>${esc(s.id)} · Class ${esc(s.class)}-${esc(s.section)}</small></div></div><span class="alert-count">${c} absences</span></div>`:''}).join('')||'<div class="empty-state">No absenteeism alerts</div>';
 if(window.Chart){
  const labels=[],data=[];
  for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);const ds=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;labels.push(dt.toLocaleDateString('en-IN',{weekday:'short'}));const rec=d.attendance.filter(a=>a.date===ds),p=rec.filter(a=>a.status==='Present').length;data.push(rec.length?Math.round(p/rec.length*100):0)}
  new Chart(document.getElementById('overviewChart'),{type:'line',data:{labels,datasets:[{label:'Attendance %',data,borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.12)',fill:true,tension:.35}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:100}}}});
  new Chart(document.getElementById('statusChart'),{type:'doughnut',data:{labels:['Present','Absent','Late','Leave'],datasets:[{data:[present,absent,late,leave],backgroundColor:['#10b981','#ef4444','#f59e0b','#6366f1'],borderWidth:0}]},options:{plugins:{legend:{position:'bottom'}},cutout:'68%'}});
  const cls=['1','2','3','4','5','6','7','8','9','10'].map(c=>{const ids=d.students.filter(s=>s.class===c).map(s=>s.id),r=d.attendance.filter(a=>a.date===today&&ids.includes(a.studentId)),p=r.filter(a=>a.status==='Present').length;return r.length?Math.round(p/r.length*100):0});
  new Chart(document.getElementById('classChart'),{type:'bar',data:{labels:['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10'],datasets:[{data:cls,backgroundColor:'#10b981',borderRadius:6}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:100}}}});
 }
});
