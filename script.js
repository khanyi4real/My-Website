console.log("Website loaded successfully!");

document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector("header h1");

    if (heading) {
        heading.addEventListener("click", () => {
            heading.textContent = "Thanks for visiting my website!";
        });
    }
});
