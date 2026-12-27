const AP={
  key:'attendpro_data',
  get(){return JSON.parse(localStorage.getItem(this.key)||'null')},
  set(v){localStorage.setItem(this.key,JSON.stringify(v))},
  uid(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
};

function esc(v=''){return String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))}
function toast(message,type='success'){const c=document.getElementById('toastContainer');if(!c)return;const e=document.createElement('div');e.className='toast '+type;e.textContent=message;c.appendChild(e);setTimeout(()=>e.remove(),3200)}
function confirmAction(message){return window.confirm(message)}
function formatDate(d){return new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
function isoToday(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function money(v){return new Intl.NumberFormat('en-IN').format(v)}

const navItems=[
 ['index.html','fa-table-columns','Dashboard'],
 ['students.html','fa-user-graduate','Students'],
 ['classes.html','fa-school','Classes'],
 ['attendance.html','fa-clipboard-check','Daily Attendance'],
 ['reports.html','fa-chart-column','Reports'],
 ['history.html','fa-clock-rotate-left','Student History'],
 ['leaves.html','fa-calendar-minus','Leave Management'],
 ['analytics.html','fa-chart-pie','Analytics']
];
function initNavigation(){
 const nav=document.getElementById('mainNav');if(!nav)return;
 const file=location.pathname.split('/').pop()||'index.html';
 nav.innerHTML=navItems.map(([p,i,t])=>`<a class="nav-item ${file===p?'active':''}" href="${p}"><i class="fa-solid ${i}"></i><span>${t}</span></a>`).join('');
 const menu=document.getElementById('menuBtn');if(menu)menu.onclick=()=>document.getElementById('sidebar').classList.toggle('open');
 const logout=document.getElementById('logoutBtn');if(logout)logout.onclick=()=>{localStorage.removeItem('attendpro_session');location.reload()};
}
function seedData(){
 if(AP.get()) return;
 const first=['Aarav','Vivaan','Aditya','Vihaan','Arjun','Sai','Ayaan','Krishna','Ishaan','Dhruv','Ananya','Diya','Aadhya','Pari','Anika','Saanvi','Myra','Aarohi','Navya','Ira'];
 const last=['Sharma','Patel','Singh','Kumar','Reddy','Gupta','Mehta','Joshi','Nair','Iyer'];
 const students=[];
 for(let i=1;i<=100;i++){
   const cls=((i-1)%10)+1, sec=['A','B','C'][(i-1)%3];
   const fn=first[(i-1)%first.length], ln=last[(i*3)%last.length];
   students.push({id:'STU'+String(i).padStart(4,'0'),name:`${fn} ${ln}`,roll:String(i).padStart(3,'0'),class:String(cls),section:sec,parentName:`${last[(i*5)%last.length]} ${i%2?'Parent':'Guardian'}`,parentPhone:`98765${String(10000+i).slice(-5)}`,address:`${10+i} Gandhi Nagar, Mumbai`,sample:true});
 }
 const classes=['1','2','3','4','5','6','7','8','9','10'].flatMap(c=>['A','B','C'].map((s,j)=>({id:'CLS-'+c+s,name:`Class ${c}`,section:s,teacher:['Meera Iyer','Rajesh Kumar','Sunita Rao','Vikram Nair'][(+c+j)%4],room:`${c}0${j+1}`,sample:true})));
 const attendance=[];const today=isoToday();
 for(let d=0;d<30;d++){const dt=new Date();dt.setDate(dt.getDate()-d);const ds=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
   for(let i=0;i<100;i++){if(d>0&&i%7===d%7)continue;const r=(i*7+d*3)%29;attendance.push({id:'ATT-'+ds+'-'+students[i].id,date:ds,studentId:students[i].id,status:r===0?'Absent':r===1?'Late':r===2?'Leave':'Present',sample:true});}
 }
 const leaves=[
  {id:'LEV1',studentId:'STU0002',from:'2026-12-24',to:'2026-12-26',reason:'Family function',status:'Pending',appliedAt:'2026-12-22',sample:true},
  {id:'LEV2',studentId:'STU0017',from:'2026-12-20',to:'2026-12-21',reason:'Fever',status:'Approved',appliedAt:'2026-12-19',sample:true},
  {id:'LEV3',studentId:'STU0041',from:'2026-12-18',to:'2026-12-18',reason:'Medical appointment',status:'Rejected',appliedAt:'2026-12-17',sample:true}
 ];
 const notifications=[
  {id:'N1',studentId:'STU0011',type:'Absent Alert',message:'Simulated alert: student marked absent',phone:'9876510011',createdAt:today,sample:true},
  {id:'N2',studentId:'STU0034',type:'Late Arrival',message:'Simulated late arrival notification',phone:'9876530034',createdAt:today,sample:true}
 ];
 AP.set({students,classes,attendance,leaves,notifications,activities:[{text:'Attendance saved for 100 students',time:'Today, 8:45 AM',icon:'fa-check'},{text:'3 new leave requests received',time:'Yesterday',icon:'fa-calendar'}],users:[{name:'Demo Admin',email:'admin@attendpro.demo',password:'admin123',role:'Admin'}]});
}
function initAppShell(){
 seedData();initNavigation();
 const theme=localStorage.getItem('attendpro_theme');if(theme==='dark')document.body.classList.add('dark');
 const themeBtn=document.getElementById('themeBtn');if(themeBtn)themeBtn.onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('attendpro_theme',document.body.classList.contains('dark')?'dark':'light');themeBtn.innerHTML=`<i class="fa-solid ${document.body.classList.contains('dark')?'fa-sun':'fa-moon'}"></i>`};
 const search=document.getElementById('globalSearch'),results=document.getElementById('searchResults');
 if(search&&results){search.oninput=()=>{const q=search.value.toLowerCase();if(!q){results.classList.add('hidden');return}const d=AP.get();const found=d.students.filter(s=>`${s.name} ${s.id} ${s.class}${s.section}`.toLowerCase().includes(q)).slice(0,8);results.innerHTML=found.map(s=>`<a class="search-result" href="history.html?id=${encodeURIComponent(s.id)}">${esc(s.name)} · ${esc(s.id)} · Class ${esc(s.class)}-${esc(s.section)}</a>`).join('')||'<div class="search-result">No results found</div>';results.classList.remove('hidden')}};
 const notifBtn=document.getElementById('notificationBtn'),panel=document.getElementById('notificationsPanel');
 if(notifBtn&&panel){notifBtn.onclick=()=>{const d=AP.get();panel.innerHTML=d.notifications.slice(-5).reverse().map(n=>`<div class="popover-item"><strong>${esc(n.type)}</strong><br>${esc(n.message)}<br><small>${esc(n.createdAt)} · ${esc(n.phone)}</small></div>`).join('')||'<div class="popover-item">No notifications</div>';panel.classList.toggle('hidden')}};
 const profile=document.getElementById('topUserName'),greeting=document.getElementById('greetingName');const session=JSON.parse(localStorage.getItem('attendpro_session')||'{}');if(session.name){if(profile)profile.textContent=session.name;if(greeting)greeting.textContent=session.name.split(' ')[0]}
 const profileBtn=document.getElementById('profileBtn');
 if(profileBtn)profileBtn.onclick=()=>{
  const s=JSON.parse(localStorage.getItem('attendpro_session')||'{}');
  document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="profileModal"><div class="modal"><div class="modal-header"><h3>My Profile</h3><button class="icon-btn" onclick="this.closest('.modal-backdrop').remove()">×</button></div><div class="modal-body"><p><strong>${esc(s.name||'Demo Admin')}</strong></p><p>${esc(s.email||'admin@attendpro.demo')}</p><p>Role: ${esc(s.role||'Admin')}</p><label>Display name<input id="profileName" value="${esc(s.name||'Demo Admin')}"></label></div><div class="modal-footer"><button class="btn secondary" onclick="this.closest('.modal-backdrop').remove()">Close</button><button class="btn primary" id="saveProfile">Save</button></div></div></div>`);
  document.getElementById('saveProfile').onclick=()=>{const name=document.getElementById('profileName').value.trim();if(!name)return toast('Display name is required','error');s.name=name;localStorage.setItem('attendpro_session',JSON.stringify(s));document.getElementById('profileModal').remove();location.reload()};
 };
}
document.addEventListener('DOMContentLoaded',()=>initAppShell());
