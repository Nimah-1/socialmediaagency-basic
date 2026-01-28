document.addEventListener('DOMContentLoaded',function(){
  // Year in footer
  const y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  const y2=document.getElementById('year2'); if(y2) y2.textContent=new Date().getFullYear();

  // Mobile nav toggle
  const toggle=document.querySelector('.nav-toggle');
  const navList=document.getElementById('nav-list');
  if(toggle && navList){
    toggle.addEventListener('click',()=>{
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('show');
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const href=this.getAttribute('href');
      if(href && href.startsWith('#')){
        const el=document.querySelector(href);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth',block:'start'});
          history.replaceState(null,'',href);
        }
      }
    });
  });

  // Video modal for portfolio
  const modal=document.getElementById('video-modal');
  const modalVideo=document.getElementById('modal-video');
  const closeBtn=document.querySelector('.video-modal .close');
  document.querySelectorAll('.media').forEach(item=>{
    item.addEventListener('click',()=>{
      const src=item.getAttribute('data-video');
      if(src && modal && modalVideo){
        modalVideo.pause();
        modalVideo.querySelector('source').src=src;
        modalVideo.load();
        modal.setAttribute('aria-hidden','false');
        modalVideo.play().catch(()=>{});
      }
    });
    item.addEventListener('keypress',e=>{ if(e.key==='Enter'){ item.click(); } });
  });
  if(closeBtn){ closeBtn.addEventListener('click',closeModal); }
  if(modal) modal.addEventListener('click',function(e){ if(e.target===modal) closeModal(); });
  function closeModal(){ if(modal && modalVideo){ modalVideo.pause(); modalVideo.currentTime=0; modal.setAttribute('aria-hidden','true'); modalVideo.querySelector('source').src=''; modalVideo.load(); } }

  // Basic client-side contact form validation (non-blocking)
  const form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      const email=form.querySelector('input[type="email"]');
      if(email && !email.value.includes('@')){
        e.preventDefault();
        alert('Please enter a valid email address.');
        email.focus();
      }
    });
  }

  // Scroll-triggered animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
