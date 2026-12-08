(function() {
  const mobilenav = document.getElementById('toggleMobileNav');
  const filter = initFilter();

  if (mobilenav && isSmallScreen()) {
    mobilenav.addEventListener('click', togglePlantList, false);
  } else {
    scrollNavToSelection();
  }

  function initFilter() {
    const filter = {
      specimins: [],
      elements: {},
      status: {},
      active: 'text',
      control: {
        visible: false
      }
    };

    filter.elements.container = document.getElementById('filtercontent');
    filter.elements.inputSection = document.getElementById('filterInputSection');
    filter.elements.familySection = document.getElementById('filterFamilySection');
    filter.elements.byInput = document.getElementById('filterByInput');
    filter.elements.byFamily = document.getElementById('filterByFamily');
    filter.elements.textSearch = document.getElementById('textSearch');
    filter.elements.filterName = document.getElementById('filterName');
    filter.elements.filterFamily = document.getElementById('filterFamily');
    filter.elements.filterHabitat = document.getElementById('filterHabitat');
    filter.elements.filterCC = document.getElementById('filterCC');
    filter.status.search = document.getElementById('searchResults');
    filter.elements.familyList = document.getElementById('familyList');
    filter.status.familyList = document.getElementById('familyList-stats');
    filter.elements.reset = document.getElementById('filterReset');
    filter.elements.control = document.getElementById('toggleFilter');

    filter.elements.byInput.addEventListener('click', updateFilterType, false);
    filter.elements.byFamily.addEventListener('click', updateFilterType, false);
    filter.elements.familyList.addEventListener('change', familyListFilterUpdate, false);
    filter.elements.textSearch.addEventListener('input', searchFilterUpdate, false);
    filter.elements.filterName.addEventListener('input', searchFilterUpdate, false);
    filter.elements.filterFamily.addEventListener('input', searchFilterUpdate, false);
    filter.elements.filterHabitat.addEventListener('input', searchFilterUpdate, false);
    filter.elements.filterCC.addEventListener('input', searchFilterUpdate, false);
    filter.elements.reset.addEventListener('click', resetFilter, false);
    filter.elements.control.addEventListener('click', toggleFilter, false);

    return filter;
  }

  function toggleFilter() {
    filter.control.visible = !filter.control.visible;

    if (filter.control.visible) {
      show(filter.elements.container, true);
    } else {
      hide(filter.elements.container, true);
    }
  }

  function updateFilterType(event) {
    if (event.target.id === 'filterByInput') {
      filter.active = 'text';
      show(filter.elements.inputSection, true);
      hide(filter.elements.familySection);
      filter.elements.byInput.classList.add('filter-active');
      filter.elements.byFamily.classList.remove('filter-active');
      // reset
    } else {
      filter.active = 'family';
      show(filter.elements.familySection, true);
      hide(filter.elements.inputSection);
      filter.elements.byFamily.classList.add('filter-active');
      filter.elements.byInput.classList.remove('filter-active');
      // reset
    }
  }

  function show(element, force=false) {
    element.style.display = '';
    if (force) {
      element.style.display = 'block';  
    }
  }

  function hide(element, force=false) {
    element.style.display = 'none';
    if (force) {
      // element.style.display = 'block';  
    }
  }

  function familyListFilterUpdate(event) {
    const sel = event.target.selectedOptions;
    if (sel.length) {
      let status = `(${sel.length})`;
      filter.status.familyList.textContent = status;

      let familyNames = [];
      for (let i = 0; i < sel.length; i++) {
        familyNames.push(sel.item(i).value);
      }

      const specimins = PLANTDATA.filter(p => {
        return familyNames.includes(p.familyname)
      });

      filter.specimins = specimins.map(s => s.latinname);
    } else {
      allSpeciminsInFilter();
      filter.status.familyList.textContent = '';
    }
    console.log(filter.specimins);
    contentListNavFiltering();
  }

  function allSpeciminsInFilter() {
    filter.specimins = Array.from(PLANTDATA.map(s => s.latinname));
  }

  function searchFilterUpdate(event) {
    const searchTerm = filter.elements.textSearch.value.toLowerCase();
    console.log(searchTerm);

    if (!searchTerm.length) {
      allSpeciminsInFilter();
      contentListNavFiltering();
      filter.status.search.textContent = '';
      return;
    }

    const keepers = [];
    const check = {
      ln:  (p) => p.latinname.toLowerCase().includes(searchTerm),
      cn:  (p) => p.commonname.toLowerCase().includes(searchTerm),
      fam: (p) => p.familyname.toLowerCase().includes(searchTerm),
      hab: (p) => p.habitat.toLowerCase().includes(searchTerm),
      cc:  (p) => String(p.ccscore) == searchTerm
    }

    for (const plant of PLANTDATA) {
      if (filter.elements.filterName.checked) {
        if (check.ln(plant) || check.cn(plant)) {
          keepers.push(plant)
        }
      }
      if (filter.elements.filterFamily.checked) {
        if (check.fam(plant)) {
          keepers.push(plant)
        }
      }
      if (filter.elements.filterHabitat.checked) {
        if (check.hab(plant)) {
          keepers.push(plant)
        }
      }
      if (filter.elements.filterCC.checked) {
        if (check.cc(plant)) {
          keepers.push(plant)
        }
      }

      if (!filter.elements.filterName.checked && !filter.elements.filterFamily.checked && !filter.elements.filterHabitat.checked && !filter.elements.filterCC.checked) {
        if (check.ln(plant) || check.cn(plant) || check.fam(plant) || check.hab(plant) || check.cc(plant)) {
          keepers.push(plant)
        }
      }
    }

    filter.specimins = Array.from(new Set(keepers.map(k => k.latinname))).sort()
    filter.status.search.textContent = `${filter.specimins.length} matches`;

    console.log(filter.specimins);
    contentListNavFiltering();
  }

  function contentListNavFiltering() {
    const list = document.getElementById('contentlist');
    let hidethese = [];

    // reset them all
    list.querySelectorAll(`li`).forEach(h => { h.style.display = ''; });
    const headers = {
      grass: document.getElementById('grasssedge'),
      forb: document.getElementById('forbes')
    };
    headers.grass.style.display = '';
    headers.forb.style.display = '';
    
    // populate the hidethese list
    const specnames = filter.specimins;
    list.querySelectorAll(`li .latinname`).forEach(lname => {
      if (!specnames.includes(lname.textContent)) {
        hidethese.push(lname.parentNode);
      }
    });

    if (hidethese.length) {
      hidethese.forEach(h => { h.style.display = 'None'; });

      // Look for forb and grass list length and hideshow headers
      // const forbTypeCheck = PLANTDATA.filter(p => specnames.includes(p.latinname)).map(f => f.forb);
      // if (forbTypeCheck.every(f => { f === false }))
      const count = {
        forb: PLANTDATA.filter(p => p.forb).length,
        grass: PLANTDATA.filter(p => !p.forb).length
      }
      if (grasssedgelist.querySelectorAll(`li[style*="display: none"]`).length === count.grass) {
        headers.grass.style.display = 'none';
      }

      if (forbelist.querySelectorAll(`li[style*="display: none"]`).length === count.forb) {
        headers.forb.style.display = 'none';
      }
    }
  }

  function resetFilter() {
    filter.elements.familyList.selectedOptions.length = 0;
    filter.elements.textSearch.value = '';
    filter.elements.filterName.checked = false;
    filter.elements.filterFamily.checked = false;
    filter.elements.filterHabitat.checked = false;
    filter.elements.filterCC.checked = false;

    filter.status.search.textContent = '';
    filter.status.familyList.textContent = '';
    allSpeciminsInFilter();
    contentListNavFiltering();
  }

  function togglePlantList() {
    const list = document.getElementById('contentlist');
    const frame = document.getElementById('plantcontent');

    const show = "❮ see plant list";
    const hide = "❱ hide plant list";

    if (mobilenav.textContent.trim() === show) {
      frame.style.display = "none";
      list.style.display = "block";
      mobilenav.textContent = hide;

      scrollNavToSelection()
    } else {
      frame.style.display = "block";
      list.style.display = "none";
      mobilenav.textContent = show;

      if (filter.control.visible) {
        toggleFilter();
      }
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