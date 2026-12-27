document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('historyStudent'))return;
 const d=AP.get(),sel=document.getElementById('historyStudent');
 d.students.forEach(s=>sel.insertAdjacentHTML('beforeend',`<option value="${s.id}">${esc(s.name)} - ${s.id}</option>`));
 const param=new URLSearchParams(location.search).get('id');if(param&&d.students.some(s=>s.id===param))sel.value=param;
 let chart;
 function render(){
  const id=sel.value,s=d.students.find(x=>x.id===id),records=d.attendance.filter(a=>a.studentId===id).sort((a,b)=>b.date.localeCompare(a.date));
  const counts={Present:0,Absent:0,Leave:0,Late:0};records.forEach(r=>counts[r.status]=(counts[r.status]||0)+1);const pct=records.length?Math.round((counts.Present/records.length)*100):0;
  document.getElementById('historyStats').innerHTML=[['Working Days',records.length,'fa-calendar','blue'],['Present',counts.Present,'fa-circle-check','green'],['Absent',counts.Absent,'fa-user-xmark','red'],['Leave',counts.Leave,'fa-calendar-minus','purple'],['Attendance',pct+'%','fa-chart-line','green']].map(([n,l,i,c])=>`<div class="stat-card"><div class="stat-icon ${c}"><i class="fa-solid ${i}"></i></div><div class="stat-info"><h2>${n}</h2><p>${l}</p></div></div>`).join('');
  document.getElementById('historyRows').innerHTML=records.slice(0,20).map(r=>`<tr><td>${formatDate(r.date)}</td><td><span class="status-pill status-${r.status.toLowerCase()}">${esc(r.status)}</span></td></tr>`).join('')||'<tr><td colspan="2"><div class="empty-state">No history</div></td></tr>';
  if(window.Chart){if(chart)chart.destroy();const recent=records.slice(0,15).reverse();chart=new Chart(document.getElementById('historyChart'),{type:'line',data:{labels:recent.map(r=>r.date.slice(5)),datasets:[{label:'Status (P=1)',data:recent.map(r=>r.status==='Present'?1:r.status==='Late'?0.75:r.status==='Leave'?0.5:0),borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.12)',fill:true,tension:.3}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:1}}}})}
 }
 sel.onchange=render;render();
});
