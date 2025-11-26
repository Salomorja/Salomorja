
document.addEventListener("DOMContentLoaded",()=>{
 const btn=document.getElementById("menuBtn");
 const nav=document.getElementById("mainNav");
 if(btn&&nav){btn.onclick=()=>nav.classList.toggle("active");}

 document.querySelectorAll(".collapsible").forEach(el=>{
   el.onclick=()=>el.classList.toggle("active");
 });
});
