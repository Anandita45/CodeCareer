// =============================
// Scroll Reveal
// =============================

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


// =============================
// FAQ Accordion
// =============================

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question=>{

    question.addEventListener("click",()=>{

        const answer = question.nextElementSibling;

        const icon = question.querySelector("span");

        if(answer.style.maxHeight){

            answer.style.maxHeight = null;

            icon.textContent = "+";

        }else{

            document.querySelectorAll(".faq-answer").forEach(item=>{

                item.style.maxHeight = null;

            });

            document.querySelectorAll(".faq-question span").forEach(item=>{

                item.textContent = "+";

            });

            answer.style.maxHeight = answer.scrollHeight + "px";

            icon.textContent = "−";

        }

    });

});


// =============================
// Contact Form Success Message
// =============================

const form = document.getElementById("contactForm");

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent successfully.");

    form.reset();

});