// Gestion du menu burger pour les écrans mobiles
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
