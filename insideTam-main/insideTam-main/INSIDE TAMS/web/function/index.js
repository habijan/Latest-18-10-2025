const openNav = document.querySelector('#menu-toggle');
const NavContainer = document.querySelector('.NavContainer');
const close = document.querySelector('#Close');

openNav.addEventListener("click", ()=> {
    if(openNav) {
        NavContainer.style.display = "flex";
    } 
})

close.addEventListener('click', ()=> {
    if (close) {
        NavContainer.style.display = "none";
        
    }
})





  const slider = document.getElementById('slider');
  let index = 0;
  const slides = document.querySelectorAll('.slide').length;
  const slideWidth = 700; 

  setInterval(() => {
    index = (index + 1) % slides;
    slider.style.transform = `translateX(${-slideWidth * index}px)`;
  }, 3000); 









































    const storiesGrid = document.getElementById('storiesGrid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const scrollDistance = 310; 
    const autoScrollInterval = 3000; 
    let scrollTimer;

    function startAutoScroll() {
        if (scrollTimer) return;

        scrollTimer = setInterval(() => {
            const scrollEnd = storiesGrid.scrollWidth - storiesGrid.clientWidth;
            
            if (storiesGrid.scrollLeft >= scrollEnd - 5) {
                storiesGrid.scrollLeft = 0;
            } else {
                storiesGrid.scrollBy({ left: scrollDistance, behavior: 'smooth' });
            }
        }, autoScrollInterval);
    }
    function stopAutoScroll() {
        clearInterval(scrollTimer);
        scrollTimer = null; 
    }
    function resetAutoScroll() {
        stopAutoScroll(); 
        startAutoScroll();
    }


    nextBtn.addEventListener('click', () => {
        storiesGrid.scrollBy({ left: scrollDistance, behavior: 'smooth' });
        resetAutoScroll();
    });
    prevBtn.addEventListener('click', () => {
        storiesGrid.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
        resetAutoScroll();
    });
    storiesGrid.addEventListener('mouseenter', stopAutoScroll);
    storiesGrid.addEventListener('mouseleave', startAutoScroll);
    startAutoScroll();
