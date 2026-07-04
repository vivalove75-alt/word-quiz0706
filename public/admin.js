document.getElementById('loginBtn').addEventListener('click',async()=>{
 const password=document.getElementById('password').value;
 const res=await fetch('/api/login',{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({password})
 });
 document.getElementById('message').textContent =
   res.ok ? '로그인 성공(다음 단계에서 관리자 화면으로 이동)' : '비밀번호가 올바르지 않습니다.';
});