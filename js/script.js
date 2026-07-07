
// PROGRAMMING QUOTE API (FIXED)
const fallbackQuotes = [
    {
        content: "Talk is cheap. Show me the code.",
        author: "Linus Torvalds"
    },
    {
        content: "Programs must be written for people to read.",
        author: "Harold Abelson"
    },
    {
        content: "First, solve the problem. Then, write the code.",
        author: "John Johnson"
    },
    {
        content: "Everybody should learn to program a computer because it teaches you how to think.",
        author: "Steve Jobs"
    },
    {
        content: "The best error message is the one that never shows up.",
        author: "Thomas Fuchs"
    },
    {
        content: "The most disastrous thing that you can ever learn is your first programming language.",
        author: "Alan Kay"}
    ];

function showQuote(data) {
    document.getElementById("api-title").textContent =
        "Programming Quote of the Day";

    document.getElementById("api-body").innerHTML =
        `"${data.content}"<br><br><b>— ${data.author}</b>`;
}

// Try API first
fetch("https://api.quotable.io/random?tags=technology")
    .then(res => res.json())
    .then(data => {
        showQuote(data);
    })
    .catch(err => {

        // fallback if API fails
        const random =
            fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];

        showQuote(random);
    });
// LOGIN FORM VALIDATION
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const message = document.getElementById("errorMessage");

        if (email === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please fill in all fields.";
            return;
        }

        if (!email.includes("@")) {
            message.style.color = "red";
            message.textContent = "Please enter a valid email address.";
            return;
        }

        if (password.length < 6) {
            message.style.color = "red";
            message.textContent = "Password must be at least 6 characters.";
            return;
        }

        message.style.color = "green";
        message.textContent = "Login Successful!";

    });

}

// ==========================// ==========================
// INTERNSHIP DATA
const internships = [

{
    company: "Google",
    logo: "assets/images/google.png",
    role: "Software Engineer Intern",
    category: "Full Stack",
    location: "Bangalore",
    duration: "6 Months",
    stipend: "₹40,000/month",
    skills: "Java, HTML, CSS, JavaScript",
    applyLink: "https://careers.google.com/"
},

{
    company: "Infosys",
    logo: "assets/images/infosys.png",
    role: "Java Backend Intern",
    category: "Backend",
    location: "Pune",
    duration: "3 Months",
    stipend: "₹25,000/month",
    skills: "Java, Spring Boot, MySQL",
    applyLink: "https://career.infosys.com/"
},

{
    company: "TCS",
    logo: "assets/images/tcs.jpg",
    role: "Frontend Developer Intern",
    category: "Frontend",
    location: "Mumbai",
    duration: "4 Months",
    stipend: "₹20,000/month",
    skills: "HTML, CSS, JavaScript",
    applyLink: "https://ibegin.tcs.com/"
},

{
    company: "Wipro",
    logo: "assets/images/wipro.png",
    role: "Python Developer Intern",
    category: "Backend",
    location: "Hyderabad",
    duration: "6 Months",
    stipend: "₹28,000/month",
    skills: "Python, Django, SQL",
    applyLink: "https://careers.wipro.com/"
},

{
    company: "Accenture",
    logo: "assets/images/accenture.png",
    role: "Full Stack Developer Intern",
    category: "Full Stack",
    location: "Bangalore",
    duration: "6 Months",
    stipend: "₹35,000/month",
    skills: "Java, React, Spring Boot",
    applyLink: "https://www.accenture.com/in-en/careers"
},

{
    company: "Cognizant",
    logo: "assets/images/cognizant.png",
    role: "UI/UX Design Intern",
    category: "UI/UX",
    location: "Chennai",
    duration: "4 Months",
    stipend: "₹22,000/month",
    skills: "Figma, Adobe XD, Prototyping",
    applyLink: "https://careers.cognizant.com/"
},

{
    company: "IBM",
    logo: "assets/images/ibm.png",
    role: "Cloud Computing Intern",
    category: "Cloud",
    location: "Bangalore",
    duration: "6 Months",
    stipend: "₹38,000/month",
    skills: "AWS, Azure, Docker",
    applyLink: "https://www.ibm.com/careers"
},

{
    company: "Deloitte",
    logo: "assets/images/deloitte.png",
    role: "Data Analyst Intern",
    category: "Data Analytics",
    location: "Hyderabad",
    duration: "5 Months",
    stipend: "₹30,000/month",
    skills: "Excel, SQL, Power BI",
    applyLink: "https://www2.deloitte.com/global/en/careers.html"
}

];

// ==========================
// DISPLAY INTERNSHIPS
// ==========================

const internshipContainer = document.getElementById("internshipContainer");

if (internshipContainer) {

function displayInternships(data) {

    internshipContainer.innerHTML = "";

    data.forEach(internship => {

        internshipContainer.innerHTML += `

        <div class="internship-card">

            <div class="company-header">

                <img src="${internship.logo}" alt="${internship.company}" class="company-logo">

                <div>
                    <h3>${internship.company}</h3>
                    <h2>${internship.role}</h2>
                </div>

            </div>

            <p>📍 ${internship.location}</p>

            <p>⏳ ${internship.duration}</p>

            <p>💰 ${internship.stipend}</p>

            <p><strong>Skills:</strong> ${internship.skills}</p>

            <a href="${internship.applyLink}" target="_blank">
    <button class="apply-btn">
        Apply Now
    </button>
</a>

        </div>

        `;
    });
}

// Show all internships initially
displayInternships(internships);

}

// ==========================
// SEARCH INTERNSHIPS
// ==========================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", function () {

        const searchText = searchInput.value.toLowerCase();

        const filteredInternships = internships.filter(internship =>

            internship.company.toLowerCase().includes(searchText) ||
            internship.role.toLowerCase().includes(searchText) ||
            internship.skills.toLowerCase().includes(searchText)

        );

        displayInternships(filteredInternships);

    });

}

// ==========================
// SCROLL REVEAL
// ==========================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach((section) => {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();