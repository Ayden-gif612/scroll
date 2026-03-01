const sun = document.querySelector('.sun');
  const moon = document.querySelector('.moon');

  window.addEventListener('scroll', () => {
    
    let f = window.scrollY / (document.body.scrollHeight - window.innerHeight);

    
    if(f < 0) f = 0;
    if(f > 1) f = 1;

    
    sun.style.transform = `translateX(${f * 100}vw)`;
    sun.style.opacity = f < 0.95 ? 1 : 0;

    
    moon.style.transform = `translateX(${100 - f * 100}vw)`;
    moon.style.opacity = f > 0.05 ? 1 : 0;

   
    document.body.style.background = f > 0.5 ? '#0b1026' : 'skyblue';
  });