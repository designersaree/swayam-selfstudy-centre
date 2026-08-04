/*========================================================
        SWAYAM STUDY CENTRE & LIBRARY
        Version 2.0
        MAIN JAVASCRIPT
========================================================*/

"use strict";

/*========================================================
            SELECTORS
========================================================*/

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const scrollLinks = document.querySelectorAll('a[href^="#"]');

/*========================================================
            MOBILE MENU
========================================================*/

if(menuToggle){

menuToggle.addEventListener("click",()=>{

navbar.classList.toggle("active");

menuToggle.classList.toggle("active");

if(menuToggle.classList.contains("active")){

menuToggle.innerHTML='<i class="fa-solid fa-xmark"></i>';

}else{

menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>';

}

});

}

/*========================================================
        CLOSE MENU AFTER CLICK
========================================================*/

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

if(window.innerWidth<=992){

navbar.classList.remove("active");

menuToggle.classList.remove("active");

menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>';

}

});

});

/*========================================================
            STICKY HEADER
========================================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.padding="0";

header.style.boxShadow="0 10px 25px rgba(0,0,0,.12)";

}else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.08)";

}

});

/*========================================================
            ACTIVE MENU
========================================================*/

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

const href=link.getAttribute("href");

if(href && href.includes(current)){

link.classList.add("active");

}

});

});

/*========================================================
            SMOOTH SCROLL
========================================================*/

scrollLinks.forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

window.scrollTo({

top:target.offsetTop-80,

behavior:"smooth"

});

}

});

});

/*========================================================
            PAGE LOADED
========================================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

console.log("Swayam Website Loaded Successfully");

});
/*========================================================
            SCROLL TO TOP BUTTON
========================================================*/

const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

scrollTopBtn.classList.add("show");

}else{

scrollTopBtn.classList.remove("show");

}

});

if(scrollTopBtn){

scrollTopBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}


/*========================================================
            COUNTER ANIMATION
========================================================*/

const counters=document.querySelectorAll(".stat-card h2");

const speed=120;

const startCounter=(counter)=>{

const update=()=>{

const target=counter.innerText.replace(/\D/g,'');

const count=+counter.getAttribute("data-count")||0;

const increment=Math.ceil(target/speed);

if(count<target){

const value=Math.min(count+increment,target);

counter.setAttribute("data-count",value);

counter.innerText=counter.innerText.replace(/\d+/,value);

requestAnimationFrame(update);

}

};

update();

};

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

startCounter(entry.target);

counterObserver.unobserve(entry.target);

}

});

},{threshold:.5});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/*========================================================
            FADE UP ANIMATION
========================================================*/

const fadeElements=document.querySelectorAll(

".course-card,.why-card,.facility-card,.stat-card,.premium-card,.pyq-card,.blog-card"

);

const fadeObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

fadeElements.forEach(item=>{

item.classList.add("fade-up");

fadeObserver.observe(item);

});


/*========================================================
            HERO IMAGE EFFECT
========================================================*/

const heroImage=document.querySelector(".hero-bg");

window.addEventListener("scroll",()=>{

let offset=window.pageYOffset;

if(heroImage){

heroImage.style.transform="translateY("+(offset*0.25)+"px)";

}

});


/*========================================================
            IMAGE LAZY LOADING
========================================================*/

const lazyImages=document.querySelectorAll("img");

const imageObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("loaded");

imageObserver.unobserve(entry.target);

}

});

});

lazyImages.forEach(img=>{

imageObserver.observe(img);

});


/*========================================================
            PAGE SCROLL PROGRESS
========================================================*/

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/height)*100;

document.documentElement.style.setProperty("--scroll",progress+"%");

});


/*========================================================
            CONSOLE MESSAGE
========================================================*/

console.log("Part 2 Loaded Successfully");
/*========================================================
                SEARCH FUNCTION
========================================================*/

const searchInput=document.querySelector(".hero-search input");
const searchButton=document.querySelector(".hero-search button");

if(searchInput && searchButton){

searchButton.addEventListener("click",()=>{

const keyword=searchInput.value.trim();

if(keyword===""){

alert("Please enter a keyword.");

return;

}

window.location.href="search.html?q="+encodeURIComponent(keyword);

});

searchInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

searchButton.click();

}

});

}


/*========================================================
            FAQ ACCORDION
========================================================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

const question=item.querySelector(".faq-question");

if(question){

question.addEventListener("click",()=>{

item.classList.toggle("active");

});

}

});


/*========================================================
            CONTACT FORM
========================================================*/

const contactForm=document.querySelector("#contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.querySelector("#name");
const email=document.querySelector("#email");
const message=document.querySelector("#message");

if(name.value.trim()===""){

alert("Please enter your name");

name.focus();

return;

}

if(email.value.trim()===""){

alert("Please enter email");

email.focus();

return;

}

if(message.value.trim()===""){

alert("Please enter message");

message.focus();

return;

}

alert("Message Sent Successfully!");

contactForm.reset();

});

}


/*========================================================
            GALLERY LIGHTBOX
========================================================*/

const galleryImages=document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.className="lightbox";

overlay.innerHTML=`

<div class="lightbox-content">

<img src="${image.src}">

<span class="close-lightbox">&times;</span>

</div>

`;

document.body.appendChild(overlay);

overlay.addEventListener("click",()=>{

overlay.remove();

});

});

});


/*========================================================
            TESTIMONIAL SLIDER
========================================================*/

const testimonialCards=document.querySelectorAll(".testimonial-card");

let currentSlide=0;

function testimonialSlider(){

if(testimonialCards.length===0)return;

testimonialCards.forEach(card=>{

card.style.display="none";

});

testimonialCards[currentSlide].style.display="block";

currentSlide++;

if(currentSlide>=testimonialCards.length){

currentSlide=0;

}

}

if(testimonialCards.length>0){

testimonialSlider();

setInterval(testimonialSlider,5000);

}


/*========================================================
            IMAGE HOVER EFFECT
========================================================*/

const images=document.querySelectorAll("img");

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transition=".4s";

img.style.transform="scale(1.03)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


/*========================================================
            LOADING COMPLETE
========================================================*/

console.log("Main JS Part 3 Loaded Successfully");
/*========================================================
        SWAYAM WEBSITE
        MAIN JS PART 4
        Production Version
========================================================*/


/*========================================================
        HEADER SHADOW
========================================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

if(window.scrollY>100){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});


/*========================================================
        BUTTON RIPPLE EFFECT
========================================================*/

const buttons=document.querySelectorAll(

".btn-primary,.btn-secondary,.course-btn,.locked-btn"

);

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/*========================================================
        ACTIVE NAVIGATION
========================================================*/

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

const href=link.getAttribute("href");

if(href && href.includes(current)){

link.classList.add("active");

}

});

});


/*========================================================
        IMAGE FADE EFFECT
========================================================*/

const allImages=document.querySelectorAll("img");

allImages.forEach(image=>{

image.loading="lazy";

image.addEventListener("load",()=>{

image.style.opacity="1";

});

});


/*========================================================
        KEYBOARD SHORTCUTS
========================================================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="/"){

const input=document.querySelector(".hero-search input");

if(input){

e.preventDefault();

input.focus();

}

}

});


/*========================================================
        DISABLE RIGHT CLICK
        (Optional)
========================================================*/

// document.addEventListener("contextmenu",(e)=>{
// e.preventDefault();
// });


/*========================================================
        CONSOLE MESSAGE
========================================================*/

console.log(

"%cSWAYAM STUDY CENTRE",

"color:#2563eb;font-size:22px;font-weight:bold;"

);

console.log(

"%cProduction Version Loaded Successfully",

"color:green;font-size:14px;"

);


/*========================================================
        WEBSITE INFO
========================================================*/

const website={

name:"SWAYAM Study Centre",

version:"2.0",

developer:"OpenAI + Sweta",

year:new Date().getFullYear()

};

console.table(website);


/*========================================================
        INITIALIZATION
========================================================*/

document.addEventListener("DOMContentLoaded",()=>{

console.log("DOM Ready");

});


window.addEventListener("load",()=>{

console.log("Website Fully Loaded");

});


/*========================================================
        END OF FILE
========================================================*/
