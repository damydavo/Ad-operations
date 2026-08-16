  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!prefersReduced && 'IntersectionObserver' in window){
    const targets = document.querySelectorAll('.channel-card, .impact-card');
    targets.forEach((el)=>{
      el.style.opacity = 0;
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
    });
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    targets.forEach(el=>io.observe(el));
    // Safety net: reveal everything after 2s regardless, in case observation
    // never fires (headless capture, non-standard viewport, etc.)
    setTimeout(()=>{
      targets.forEach(el=>{ el.style.opacity = 1; el.style.transform = 'translateY(0)'; });
    }, 2000);
  }