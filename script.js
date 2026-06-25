window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

if(window.scrollY > 100){
header.style.background="#0D2340";
}else{
header.style.background="rgba(13,35,64,.85)";
}

});

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});

});

const cards=document.querySelectorAll(
".service-card,.why-card"
);

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition="all .7s ease";

observer.observe(card);

});
