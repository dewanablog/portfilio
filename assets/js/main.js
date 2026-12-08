const toggle=document.getElementById("nav-toggle");const menu=document.getElementById("nav-menu");const links=document.querySelectorAll(".nav__link");
if(toggle&&menu){toggle.addEventListener("click",()=>menu.classList.toggle("show"))}
links.forEach(link=>link.addEventListener("click",()=>menu.classList.remove("show")));
const sections=document.querySelectorAll("section[id]");
window.addEventListener("scroll",()=>{const y=window.scrollY+120;sections.forEach(section=>{const top=section.offsetTop,height=section.offsetHeight,id=section.id,link=document.querySelector('.nav__link[href="#'+id+'"]');if(link)link.classList.toggle("active-link",y>=top&&y<top+height)})});
