// TODO search content (but how for all html??)
const mobilenav = document.getElementById('toggleMobileNav');

if (isSmallScreen()) {
  mobilenav.addEventListener('click', togglePlantList, false);
}

function togglePlantList() {
  const content = document.getElementById('content');
  const list = document.getElementById('contentlist');
  const frame = document.getElementById('plantcontent');

  const show = "❮ see plant list";
  const hide = "❱ hide plant list";

  if (mobilenav.textContent === show) {
    frame.style.display = "none";
    list.style.display = "block";
    mobilenav.textContent = hide;

    window.setTimeout(() => {                
      content.scrollTo = content.getAttribute('dataScrollPos');
      const who = location.toString().substring(location.toString().lastIndexOf('/')+1) + '.html'

      content.querySelector(`li a[href="${who}"]`).parentNode.scrollIntoView({ behavior: "instant", block: "nearest" });
    }, 50);
  } else {
    frame.style.display = "block";
    list.style.display = "none";
    mobilenav.textContent = show;
  }
}

function isSmallScreen() {
    return window.innerWidth <= 500;
}
