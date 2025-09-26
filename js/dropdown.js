// ==================== DROPDOWN AVATAR ====================
const avatarBtn = document.getElementById("avatar-btn");
const dropdownMenu = document.getElementById("dropdown-menu");

if (avatarBtn && dropdownMenu) {
  avatarBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
  });

  document.addEventListener("click", (event) => {
    if (!avatarBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
      dropdownMenu.classList.remove("show");
    }
  });
}
