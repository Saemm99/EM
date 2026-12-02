const navToggle = document.querySelector(".nav-toggle")
const navLink = document.querySelector(".nav-link")

navToggle.addEventListener("click", () => {
    navLink.classList.toggle("is-open");
});

navLink.querySelectorAll("a").forEach((link)=>{
    link.addEventListener('click', ()=>{
        navLink.classList.remove("is-open");
    });
});