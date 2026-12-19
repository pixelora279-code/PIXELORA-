const menu=document.querySelector('.menu-btn');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.querySelector('#year').textContent=new Date().getFullYear();
let english=false;document.querySelector('#langToggle').addEventListener('click',()=>{english=!english;document.body.classList.toggle('en',english);document.documentElement.lang=english?'en':'ar';document.documentElement.dir=english?'ltr':'rtl';document.querySelector('#langToggle').textContent=english?'عربي':'EN';document.querySelectorAll('[data-ar][data-en]').forEach(el=>{const val=el.dataset[english?'en':'ar'];if(el.tagName==='INPUT'||el.tagName==='TEXTAREA')el.placeholder=val;else el.innerHTML=val;});});
const contactForm=document.querySelector('#contactForm');
contactForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const button=contactForm.querySelector('button[type="submit"]');
  const status=document.querySelector('#formStatus');
  const original=button.textContent;
  button.disabled=true;
  status.textContent=english?'Sending your request…':'جاري إرسال طلبك…';
  const values=Object.fromEntries(new FormData(contactForm).entries());
  values._subject='طلب خدمة جديد من موقع PIXELORA';
  values._template='table';
  try{
    const response=await fetch('https://formsubmit.co/ajax/pixelora279@gmail.com',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(values)
    });
    const result=await response.json();
    if(!response.ok||result.success===false) throw new Error(result.message||'Submission failed');
    status.textContent=english?'Your request was sent successfully. We will contact you soon.':'تم إرسال طلبك بنجاح! هنراجع التفاصيل ونتواصل معاك قريبًا.';
    contactForm.reset();
  }catch(error){
    status.textContent=english?'We could not send your request. Please try again or email us directly.':'ماقدرناش نرسل الطلب دلوقتي. حاول تاني أو ابعتلنا على البريد مباشرة.';
  }finally{
    button.disabled=false;
    button.textContent=original;
  }
});