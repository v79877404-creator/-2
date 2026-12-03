document.querySelectorAll('.card').forEach(function(c){
 var b=c.querySelector('.tg');
 b.addEventListener('click',function(){
  var o=c.classList.toggle('open');
  b.setAttribute('aria-expanded',o);
  b.textContent=o?'Скрыть':'Интересный факт';
 });
});
