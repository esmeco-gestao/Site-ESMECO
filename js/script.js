const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('navLinks');
toggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));toggle.textContent=opened?'✕':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
const contactForm=document.getElementById('contactForm');
const formStatus=document.getElementById('formStatus');
const submitContact=document.getElementById('submitContact');
contactForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const endpoint=contactForm.getAttribute('action')||'';
  if(!endpoint.startsWith('https://formspree.io/f/')){
    formStatus.className='form-status error';
    formStatus.textContent='A configuração do formulário está incompleta. Entre em contato pelo WhatsApp da ESMECO.';
    return;
  }
  submitContact.disabled=true;
  submitContact.innerHTML='Enviando...';
  formStatus.className='form-status';
  formStatus.textContent='';
  try{
    const response=await fetch(endpoint,{
      method:'POST',
      body:new FormData(contactForm),
      headers:{'Accept':'application/json'}
    });
    const result=await response.json().catch(()=>({}));
    if(response.ok){
      formStatus.className='form-status success';
      formStatus.textContent='Solicitação enviada com sucesso! A equipe ESMECO entrará em contato.';
      contactForm.reset();
    }else{
      throw new Error(result.errors?.map(item=>item.message).join(' ')||'Não foi possível enviar sua solicitação. Verifique os dados e tente novamente.');
    }
  }catch(error){
    formStatus.className='form-status error';
    formStatus.textContent=error.message||'Ocorreu um erro no envio. Tente novamente ou fale conosco pelo WhatsApp.';
  }finally{
    submitContact.disabled=false;
    submitContact.innerHTML='Enviar solicitação <span>→</span>';
  }
});
const sections=[...document.querySelectorAll('main section[id]')];const links=[...document.querySelectorAll('.nav-links a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));}
