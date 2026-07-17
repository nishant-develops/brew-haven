// ===============================
// Scroll Reveal
// ===============================

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSection);

function revealSection(){

    reveals.forEach(item=>{

        const windowHeight = window.innerHeight;

        const elementTop = item.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            item.classList.add("active");

        }

    });

}

revealSection();
const progressBars = document.querySelectorAll(".progress");

let skillsAnimated = false;

window.addEventListener("scroll", () => {

    const skills = document.querySelector("#skills");

    if (!skills || skillsAnimated) return;

    const top = skills.getBoundingClientRect().top;

    if (top < window.innerHeight - 150) {

        progressBars.forEach(bar => {

            bar.style.width = bar.dataset.width;

        });

        skillsAnimated = true;
    }

});