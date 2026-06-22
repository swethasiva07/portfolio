// TYPING EFFECT

const text = "FULL STACK DEVELOPER";
let index = 0;

function typingEffect() {

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect,100);
    }
}

window.onload = () => {
    typingEffect();
};

// AOS ANIMATION

AOS.init({
    duration:1000,
    once:true
});

// NAVBAR GLOW ON SCROLL

window.addEventListener("scroll",()=>{

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 0 20px rgba(0,245,255,0.3)";

    }else{

        navbar.style.boxShadow = "none";

    }

});

// REVEAL SECTIONS

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll",()=>{

    sections.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";
        }

    });

});

// INITIAL STYLE

sections.forEach(section=>{

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 1s ease";

});

// SKILL CARD GLOW EFFECT

const cards = document.querySelectorAll(".skill-card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const x = e.offsetX;
        const y = e.offsetY;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(0,245,255,0.25),
        rgba(255,255,255,0.05))`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background =
        "rgba(255,255,255,0.05)";

    });

});

// PROJECT CARD HOVER

const projects =
document.querySelectorAll(".project-card");

projects.forEach(project=>{

    project.addEventListener("mouseenter",()=>{

        project.style.boxShadow =
        "0 0 30px #00F5FF";

    });

    project.addEventListener("mouseleave",()=>{

        project.style.boxShadow = "none";

    });

});