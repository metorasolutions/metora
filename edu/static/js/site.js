(function(){
  var btns=document.querySelectorAll('.ep-switch button');
  var eps=document.querySelectorAll('.episode');
  function show(id){
    eps.forEach(function(e){e.classList.toggle('hidden',e.id!==id)});
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-ep')===id?'true':'false')});
  }
  btns.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-ep'))})});
})();
