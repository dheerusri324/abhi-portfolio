const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const messageForm = document.getElementById("messageForm");
const formStatus = document.getElementById("formStatus");

messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields before sending.";
        formStatus.style.color = "#ff6f61";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "#ff6f61";
        return;
    }

    formStatus.textContent = `Thank you, ${name}! Your message is ready.`;
    formStatus.style.color = "#2fbf71";
    messageForm.reset();
});

document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        const navbar = document.getElementById("portfolioNav");
        if (navbar.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbar).hide();
        }
    });
});
