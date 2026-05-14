document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = this.href;

        document.body.style.opacity = "0";
        document.body.style.transform = "translateX(-40px)";
        document.body.style.transition = "0.6s ease";

        setTimeout(() => {
            window.location.href = target;
        }, 600);
    });
});

// efek muncul saat halaman dibuka
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
    document.body.style.transform = "translateX(0)";
});