 const character = document.getElementById('character');
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        character.style.animation = 'none';
        void character.offsetWidth; 
        character.style.animation = ''; 
      }
    });

	   
    const track = document.querySelector('.carousel__track');
    const items = document.querySelectorAll('.carousel__item');
    const dots = document.querySelectorAll('.dot');
    
    let activeIndex = 1; 

    function updateCarousel(instant = false) {
      items.forEach((item, index) => {
        if (index === activeIndex) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      let dotIndex = activeIndex - 1; 
      if (activeIndex === 0) dotIndex = 7; 
      if (activeIndex === 9) dotIndex = 0;

      dots.forEach((dot, index) => {
        if (index === dotIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });

      let offset = 0;
      for (let i = 0; i < activeIndex; i++) {
        offset += 210 + 24; 
      }
      
      if (instant) {
        track.style.transition = 'none';
        track.style.transform = `translateX(-${offset}px)`;
        void track.offsetWidth; 
        track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
      } else {
        track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
        track.style.transform = `translateX(-${offset}px)`;
      }
    }

    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        if (index === activeIndex) return;
        
        activeIndex = index;
        updateCarousel();
        
        if (activeIndex === 9) {
          setTimeout(() => { 
            activeIndex = 1; 
            updateCarousel(true); 
          }, 500); 
        } 
        else if (activeIndex === 0) {
          setTimeout(() => { 
            activeIndex = 8; 
            updateCarousel(true); 
          }, 500);
        }
      });
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        let targetIndex = index + 1; 
        if (targetIndex === activeIndex) return;
        
        activeIndex = targetIndex;
        updateCarousel();
      });
    });

    updateCarousel();
	   
    const bigCloud = document.querySelector('.clouds__img--big');
    const smallCloud = document.querySelector('.clouds__img--small');

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        
        bigCloud.style.animation = 'none';
        void bigCloud.offsetWidth;
        bigCloud.style.animation = ''; 
        
       
        smallCloud.style.animation = 'none';
        void smallCloud.offsetWidth;
        smallCloud.style.animation = ''; 
      }
    });