(function() {
  const mobilenav = document.getElementById('toggleMobileNav');

  if (isSmallScreen()) {
    mobilenav.addEventListener('click', togglePlantList, false);
  } else {
    scrollNavToSelection();
  }

  function togglePlantList() {
    const list = document.getElementById('contentlist');
    const frame = document.getElementById('plantcontent');

    const show = "❮ see plant list";
    const hide = "❱ hide plant list";

    if (mobilenav.textContent === show) {
      frame.style.display = "none";
      list.style.display = "block";
      mobilenav.textContent = hide;

      scrollNavToSelection()
    } else {
      frame.style.display = "block";
      list.style.display = "none";
      mobilenav.textContent = show;
    }
  }

  function isSmallScreen() {
    return window.innerWidth <= 500;
  }

  function scrollNavToSelection() {
    const who = location.toString().substring(location.toString().lastIndexOf('/') + 1) + '.html';
    if (who !== '.html') {
      const content = document.getElementById('content');
      content.querySelector(`li a[href="${who}"]`).parentNode.scrollIntoView({ behavior: "instant", block: "center" });
    }
  }
})();