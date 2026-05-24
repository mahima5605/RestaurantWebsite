const navbar=document.querySelector('.navbar');
const sections=document.querySelectorAll('section');
const navLinks=document.querySelectorAll('.nav-link');
window.addEventListener("scroll",()=>{
    if(window.scrollY>50){
        navbar.classList.add("scroll-nav");
    }
    else{
        navbar.classList.remove("scroll-nav");
    }
    sections.forEach((section)=>{
        const top=section.offsetTop-200;
        const height=section.offsetHeight;
        const id=section.getAttribute('id');
       if(window.scrollY >= top && window.scrollY < top + height){
            navLinks.forEach((link)=>{
                link.classList.remove('active');
            });
            const activeLink=document.querySelector(`.nav-link[href*="#${id}"]`);

            if(activeLink){
                activeLink.classList.add('active');
            }
        }
    });
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.navbar-toggler').click();
  });
});