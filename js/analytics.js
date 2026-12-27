document.addEventListener('DOMContentLoaded',()=>{
 seedData();if(!document.getElementById('trendChart'))return;
 const d=AP.get();
 const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],trend=months.map((_,m)=>{const r=d.attendance.filter(a=>new Date(a.date+'T00:00:00').getMonth()===m);const p=r.filter(a=>a.status==='Present').length;return r.length?Math.round(p/r.length*100):0});
 const present=d.attendance.filter(a=>a.status==='Present').length,absent=d.attendance.filter(a=>a.status==='Absent').length;
 const classVals=[1,2,3,4,5,6,7,8,9,10].map(c=>{const ids=d.students.filter(s=>s.class===String(c)).map(s=>s.id),r=d.attendance.filter(a=>ids.includes(a.studentId)),p=r.filter(a=>a.status==='Present').length;return r.length?Math.round(p/r.length*100):0});
 new Chart(document.getElementById('trendChart'),{type:'line',data:{labels:months,datasets:[{data:trend,borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.1)',fill:true,tension:.35}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:100}}}});
 new Chart(document.getElementById('compareChart'),{type:'doughnut',data:{labels:['Present','Absent'],datasets:[{data:[present,absent],backgroundColor:['#10b981','#ef4444']}]},options:{plugins:{legend:{position:'bottom'}},cutout:'65%'}});
 new Chart(document.getElementById('analyticsClassChart'),{type:'bar',data:{labels:['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10'],datasets:[{data:classVals,backgroundColor:'#6366f1',borderRadius:6}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:100}}}});
 const performance=d.students.map(s=>{const r=d.attendance.filter(a=>a.studentId===s.id),p=r.filter(a=>a.status==='Present').length;return {s,pct:r.length?Math.round(p/r.length*100):0}}).sort((a,b)=>b.pct-a.pct).slice(0,10);
 document.getElementById('performanceRows').innerHTML=performance.map(x=>`<tr><td>${esc(x.s.name)}</td><td>${esc(x.s.class)}-${esc(x.s.section)}</td><td><strong>${x.pct}%</strong></td></tr>`).join('');
});
