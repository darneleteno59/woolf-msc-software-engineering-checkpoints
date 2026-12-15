// Management of the burger menu for mobile screens
const menuBurgerIcon = document.getElementById("main-menu-burger");
menuBurgerIcon.addEventListener("click", () => {
  const navMenuBurger = document.querySelector(".menu-burger");
  navMenuBurger.classList.toggle("hidden");

  if (!navMenuBurger.classList.contains("hidden")) {
    const burgerCloseIcon = document.createElement("div");
    burgerCloseIcon.classList.add("burger-close-icon", "cursor-pointer");
    burgerCloseIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    `;
    menuBurgerIcon.replaceWith(burgerCloseIcon);

    burgerCloseIcon.addEventListener("click", () => {
      navMenuBurger.classList.add("hidden");
      burgerCloseIcon.replaceWith(menuBurgerIcon);
    });
  }
});

// Management of the accordion for tours
const accordion = document.querySelector("#tours-accordion");

const buttons = accordion.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    // Close all accordion items
    buttons.forEach((item) => {
      const panelId = item.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const icon = item.querySelector(".accordion-icon");

      item.setAttribute("aria-expanded", "false");
      panel.hidden = true;
      icon.classList.remove("rotate-180");
    });

    // Open the clicked accordion item if it was not already expanded
    if (!isExpanded) {
      const panelId = button.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const icon = button.querySelector(".accordion-icon");

      button.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      icon.classList.add("rotate-180");
    }
  });
});
