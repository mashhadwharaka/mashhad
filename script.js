(function(){
  var PHONE='201002497237';
  document.querySelectorAll('[data-wa]').forEach(function(a){
    var plan=a.getAttribute('data-plan');
    var msg='أهلاً، عايز أشتري مكتبة مشهد وحركة'+(plan?' - '+plan:'')+'. هبعتلك سكرين التحويل.';
    a.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg);
    a.target='_blank';a.rel='noopener';
  });
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-copy');
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='اتنسخ ✓'},function(){b.textContent=t});
      setTimeout(function(){b.textContent='نسخ الرقم'},2000);
    });
  });
})();
