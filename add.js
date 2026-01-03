const listClose = document.querySelector("#list-close");
const listOpen = document.querySelector("#list-open");
const list = document.querySelector(".nav__list");

listOpen.addEventListener("click", () => {
    list.style.right = "0";
})
listClose.addEventListener("click", () => {
    list.style.right = "-150%";
})