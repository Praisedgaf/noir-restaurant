
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'), links=document.querySelector('.links');
 if(toggle&&links) toggle.addEventListener('click',()=>links.classList.toggle('open'));
 const form=document.querySelector('#enquiry-form');
 if(form){
   form.addEventListener('submit',()=>{
     const btn=form.querySelector('button[type="submit"]');
     if(btn){btn.disabled=true;btn.textContent='Sending…';}
   });
 }
});
