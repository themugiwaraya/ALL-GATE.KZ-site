document.addEventListener('DOMContentLoaded', function () {
  // smooth scroll handlers for elements with .js-scroll and data-target
  document.querySelectorAll('.js-scroll').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var targetId = el.dataset.target;
      if (!targetId) return;
      var node = document.getElementById(targetId);
      if (node) node.scrollIntoView({ behavior: 'smooth' });
    });
  });
});
