/* =========================
   HELLO BUTTON
========================= */

function sayHello() {

    document.getElementById("message").textContent =
        "Hello Vincent! 👋 Welcome to my app!";
}


/* =========================
   NAVIGATION
========================= */

function showSection(sectionId, clickedButton) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    const selectedSection = document.getElementById(sectionId);

    selectedSection.classList.add("active");


    const buttons = document.querySelectorAll("nav button");

    buttons.forEach(function(button) {

        button.classList.remove("active");

    });


    if (clickedButton) {

        clickedButton.classList.add("active");

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================
   CONTACT FORM
========================= */

function sendMessage() {

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const userMessage =
        document.getElementById("userMessage").value.trim();

    const contactMessage =
        document.getElementById("contactMessage");


    if (name === "" || email === "" || userMessage === "") {

        contactMessage.textContent =
            "Please fill in all the fields.";

        return;
    }


    contactMessage.textContent =
        "Thanks, " + name +
        "! Your message has been received. 🎉";


    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("userMessage").value = "";
}


/* =========================
   START WEBSITE
========================= */

document.addEventListener("DOMContentLoaded", function() {

    const firstButton =
        document.querySelector("nav button");

    showSection("home", firstButton);

});