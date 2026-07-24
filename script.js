// ===== Welcome Message =====
window.addEventListener("load", () => {
    console.log("Welcome to Kavini's Portfolio!");
});

// ===== Contact Form =====
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = form.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill in all fields!");
        return;
    }

    alert("Thank you, " + name + "! Your message has been sent successfully.");

    form.reset();
});

// ===== Header Scroll Effect =====
window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.background = "rgba(0,0,0,0.85)";
        header.style.boxShadow = "0 0 20px #00d9ff";
    }else{
        header.style.background = "rgba(0,0,0,0.45)";
        header.style.boxShadow = "none";
    }

});

// ===== Scroll To Top Button =====

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#00d9ff";
topBtn.style.color = "#000";
topBtn.style.fontSize = "24px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 0 15px #00d9ff";
topBtn.style.transition = "0.3s";

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// ===== Fade Animation =====

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        const screen = window.innerHeight;

        if(position < screen - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});