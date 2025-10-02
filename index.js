// get elements

// search box
const searchIconElement = document.getElementById("search-icon");
const searchBoxElement = document.getElementById("search-box");

// menu bar
const menuElement = document.getElementById("menu-icon");
const navBarElement = document.getElementById("navbar");

// state variables
let isVisibleSearchBox = false;
let isVisibleMenubar = false;

// add event listner

// search icon event listener
searchIconElement.addEventListener("click", () => {
  // Close menu if open
  if (isVisibleMenubar) {
    navBarElement.classList.add("hidden");
    isVisibleMenubar = false;
  }
  // Toggle search box
  if (isVisibleSearchBox) {
    searchBoxElement.classList.add("hidden");
  } else {
    searchBoxElement.classList.remove("hidden");
  }
  isVisibleSearchBox = !isVisibleSearchBox;
});

// menu icon event listener
menuElement.addEventListener("click", () => {
  // Close search box if open
  if (isVisibleSearchBox) {
    searchBoxElement.classList.add("hidden");
    isVisibleSearchBox = false;
  }

  // Toggle menu bar
  if (isVisibleMenubar) {
    navBarElement.classList.add("hidden");
  } else {
    navBarElement.classList.remove("hidden");
  }
  isVisibleMenubar = !isVisibleMenubar;
});


document.addEventListener('click', (event) => {
  if (!searchIconElement.contains(event.target) && 
      !searchBoxElement.contains(event.target) &&
      !menuElement.contains(event.target) &&
      !navBarElement.contains(event.target)) {
    
    if (isVisibleSearchBox) {
      searchBoxElement.classList.add("hidden");
      isVisibleSearchBox = false;
    }
    
    if (isVisibleMenubar) {
      navBarElement.classList.add("hidden");
      isVisibleMenubar = false;
    }
  }
});