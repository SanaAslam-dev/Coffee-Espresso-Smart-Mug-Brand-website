// Newsletter Form Submission
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for subscribing to BrewMate!");
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
