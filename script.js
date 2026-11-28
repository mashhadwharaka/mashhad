(function(){
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-copy');
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='اتنسخ ✓'},function(){b.textContent=t});
      setTimeout(function(){b.textContent='نسخ الرقم'},2000);
    });
  });
})();
