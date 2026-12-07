(function() {
  const mobilenav = document.getElementById('toggleMobileNav');

  if (isSmallScreen()) {
    mobilenav.addEventListener('click', togglePlantList, false);
  } else {
    scrollNavToSelection();
  }

  // almost pretty much last: filter panel toggle
  // family filtering of plants
  const filter = {
    specimins: [],
    status: {},

  };

  filter.familyList = document.getElementById('familyList');
  filter.status.familyList = document.getElementById('familyList-stats');
  // console.log(filter.familyList);

  filter.familyList.addEventListener('change', familyListFilterUpdate, false);

  function familyListFilterUpdate(event) {
    // console.log(event.target);
    // console.log(event.target.selectedOptions);
    const sel = event.target.selectedOptions;
    if (sel.length) {
      let status = `(${sel.length})`;
      // if (sel.length > 1) { }
      filter.status.familyList.textContent = status;

      let familyNames = [];
      for (let i = 0; i < sel.length; i++) {
        familyNames.push(sel.item(i).value);
      }

      const specimins = PLANTDATA.filter(p => {
        return familyNames.includes(p.familyname)
      });

      const specnames = specimins.map(s => s.latinname);
      determineFilterList(specnames, 'familyList');
      contentListNavFiltering();
    } else {
      filter.status.familyList.textContent = '';
    }
  }

  function determineFilterList(specnames, filtertype) {
    filter.specimins = Array.from(new Set([...filter.specimins, ...specnames]));
    console.log('show these:');
    console.log(filter.specimins);
  }

  function contentListNavFiltering() {
    const list = document.getElementById('contentlist');
    let hidethese = [];

    // reset them all
    list.querySelectorAll(`li`).forEach(h => { h.style.display = ''; });
    
    // populate the hidethese list
    const specnames = filter.specimins;
    list.querySelectorAll(`li .latinname`).forEach(lname => {
      if (!specnames.includes(lname.textContent)) {
        hidethese.push(lname.parentNode);
      }
    });

    if (hidethese.length) {
      hidethese.forEach(h => { h.style.display = 'None'; });
      // console.log(hidethese);
      // Look for forb and grass list length and hideshow headers
    }
  }
  // hide navigation items
  // reset filter family
  // reset navigation items
  // search of items
  // search of only spefied keys
  // reset of search
  // reset of search filter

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