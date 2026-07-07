// ===============================
// SEARCH FUNCTIONALITY
// ===============================
const counter = document.getElementById("resourceCounter");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".resource-card");
const noResults=document.getElementById("noResults");

function filterResources(){

    const value=searchInput.value.toLowerCase().trim();

    let visible=0;

    cards.forEach(card=>{

        const text=card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display="block";

            visible++;

        }

        else{

            card.style.display="none";

        }

    });

    counter.textContent=visible;

    if(visible===0){

        noResults.style.display="block";

    }

    else{

        noResults.style.display="none";

    }

}

// Search button
searchBtn.addEventListener("click", filterResources);

// Live Search
searchInput.addEventListener("input", filterResources);

// Enter Key
searchInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        filterResources();

    }

});

// ===============================
// CATEGORY FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active Button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        cards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {

                card.style.display = "block";
updateCounter();
            } else {

                card.style.display = "none";
updateCounter();
            }

        });

    });

});

// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===============================
// ENTER KEY SEARCH
// ===============================

searchInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        filterResources();

    }

});
updateCounter();

function updateCounter(){

    const visibleCards = [...cards].filter(card =>
        card.style.display !== "none"
    );

    counter.textContent = visibleCards.length;

}
