document.addEventListener('DOMContentLoaded',()=>{
 const loginScreen=document.getElementById('loginScreen'),shell=document.getElementById('appShell');
 if(!loginScreen||!shell)return;
 const session=JSON.parse(localStorage.getItem('attendpro_session')||'null');
 if(session){loginScreen.classList.add('hidden');shell.classList.remove('hidden')}
 else{loginScreen.classList.remove('hidden');shell.classList.add('hidden')}
 document.querySelectorAll('[data-auth]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-auth]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('loginForm').classList.toggle('hidden',b.dataset.auth==='register');document.getElementById('registerForm').classList.toggle('hidden',b.dataset.auth==='login')});
 document.querySelector('.password-field i')?.addEventListener('click',e=>{const i=e.target.previousElementSibling;i.type=i.type==='password'?'text':'password'});
 document.getElementById('forgotBtn')?.addEventListener('click',()=>toast('Demo reset link is not delivered in this frontend-only application'));
 document.getElementById('loginForm')?.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target),d=AP.get(),u=d.users.find(x=>x.email===fd.get('email')&&x.password===fd.get('password'));if(!u){toast('Invalid demo credentials','error');return}localStorage.setItem('attendpro_session',JSON.stringify(u));location.reload()});
 document.getElementById('registerForm')?.addEventListener('submit',e=>{
  e.preventDefault();const fd=new FormData(e.target),d=AP.get(),email=String(fd.get('email'));
  if(d.users.some(x=>x.email===email)){toast('An account already exists with this email','error');return}
  d.users.push({name:String(fd.get('name')),email,password:String(fd.get('password')),role:String(fd.get('role'))});AP.set(d);toast('Account created. Please sign in.');document.querySelector('[data-auth="login"]').click();
 });
});
