// Book-a-call popup: duration picker, then the Cal.com booking page in an iframe.
(function () {
  var modal = document.getElementById('book-call-modal');
  if (!modal) return;
  var pick = document.getElementById('book-call-pick');
  var frameWrap = document.getElementById('book-call-frame-wrap');
  var frame = document.getElementById('book-call-frame');
  var backBtn = document.getElementById('book-call-back');
  var directLink = document.getElementById('book-call-direct');

  function showPicker() {
    if (frame) frame.src = '';
    if (frameWrap) frameWrap.hidden = true;
    if (pick) pick.hidden = false;
  }
  function open(e) {
    if (e) e.preventDefault();
    showPicker();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    showPicker();
  }
  document.querySelectorAll('.book-call-btn').forEach(function (btn) {
    if (btn.closest('#book-call-modal')) return;
    btn.addEventListener('click', open);
  });
  modal.querySelectorAll('.ms-book-duration').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-book-url');
      if (directLink) directLink.href = url;
      if (frame) frame.src = url;
      if (pick) pick.hidden = true;
      if (frameWrap) frameWrap.hidden = false;
    });
  });
  if (backBtn) backBtn.addEventListener('click', showPicker);
  modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
})();
