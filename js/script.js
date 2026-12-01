
// Course Search and Category Filter

const searchInput = document.getElementById("courseSearch");
const categoryFilter = document.getElementById("categoryFilter");
const courseCards = document.querySelectorAll(".course-card");

function filterCourses() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    courseCards.forEach(function(card) {
        const courseName = card.querySelector("h5").textContent.toLowerCase();
        const courseDescription = card.querySelector("p").textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch =
            courseName.includes(searchText) ||
            courseDescription.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === cardCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Run filter when user types
searchInput.addEventListener("input", filterCourses);

// Run filter when category changes
categoryFilter.addEventListener("change", filterCourses);


// Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const status = document.getElementById("contactStatus");

    // Check empty fields
    if (name === "" || email === "" || subject === "" || message === "") {
        status.textContent = "Please fill in all the fields.";
        status.style.color = "red";
        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.style.color = "red";
        return;
    }

    // Success message
    status.textContent = "Thank you! Your message has been validated successfully.";
    status.style.color = "green";

    contactForm.reset();
});


// Admission Form Validation

const admissionForm = document.getElementById("admissionForm");

admissionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("studentCourse").value;
    const message = document.getElementById("studentMessage").value.trim();

    const status = document.getElementById("admissionStatus");

    // Check empty fields
    if (!name || !email || !phone || !course || !message) {
        status.textContent = "Please fill in all the fields.";
        status.style.color = "red";
        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.style.color = "red";
        return;
    }

    // Validate 10-digit phone number
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        status.textContent = "Please enter a valid 10-digit phone number.";
        status.style.color = "red";
        return;
    }

    // Show success message
    status.textContent = "Your enquiry has been validated successfully!";
    status.style.color = "green";

    admissionForm.reset();

});


// Dynamic Course Details

const courseDetails = {

    "Web Development": {
        description: "Learn to build modern and responsive websites.",
        about: "Learn how to design and develop modern websites using HTML, CSS, JavaScript and Bootstrap 5.",
        demand: "Businesses and startups need websites to reach customers. This creates opportunities for skilled web developers.",
        why: "You can build your own websites, create a portfolio and explore freelance or job opportunities.",
        skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Responsive Design", "Git & GitHub"],
        curriculum: ["HTML Fundamentals", "CSS and Styling", "Responsive Web Design", "JavaScript Basics", "Bootstrap 5", "Website Project", "Git & GitHub"],
        careers: ["Frontend Developer", "Web Designer", "Junior Web Developer", "Freelance Web Developer"],
        duration: "8 Weeks",
        fees: "₹3,499"
    },

    "Python Programming": {
        description: "Learn Python programming from basics to practical applications.",
        about: "Understand Python programming and learn how to write simple and effective programs.",
        demand: "Python is widely used in software development, automation, data science and artificial intelligence.",
        why: "Python has beginner-friendly syntax and can help you explore multiple technology fields.",
        skills: ["Python Basics", "Variables and Data Types", "Loops", "Functions", "OOP", "File Handling", "Problem Solving"],
        curriculum: ["Introduction to Python", "Variables and Data Types", "Conditional Statements and Loops", "Functions and Modules", "Object-Oriented Programming", "File Handling", "Mini Projects"],
        careers: ["Python Developer", "Junior Software Developer", "Automation Developer", "Entry-Level Data Analyst"],
        duration: "6 Weeks",
        fees: "₹2,999"
    },

    "Java Programming": {
        description: "Develop strong programming skills using Java.",
        about: "Learn Java fundamentals and object-oriented programming to build reliable applications.",
        demand: "Java is used in enterprise software, backend development and Android-related technologies.",
        why: "Java helps develop strong programming fundamentals and prepares you for software development roles.",
        skills: ["Java Basics", "OOP Concepts", "Exception Handling", "Collections", "Problem Solving"],
        curriculum: ["Introduction to Java", "Variables and Data Types", "Control Statements", "Classes and Objects", "Inheritance and Polymorphism", "Exception Handling", "Collections and Mini Projects"],
        careers: ["Java Developer", "Backend Developer", "Software Engineer", "Application Developer"],
        duration: "8 Weeks",
        fees: "₹3,499"
    },

    "Data Structures & Algorithms": {
        description: "Improve your problem-solving and coding skills.",
        about: "Understand how data is organized and how algorithms solve computational problems efficiently.",
        demand: "DSA is an important foundation for software engineering and technical coding interviews.",
        why: "It improves logical thinking, problem-solving ability and coding interview preparation.",
        skills: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Sorting", "Searching"],
        curriculum: ["Introduction to DSA", "Arrays and Strings", "Linked Lists", "Stacks and Queues", "Trees and Graphs", "Sorting and Searching", "Problem-Solving Practice"],
        careers: ["Software Developer", "Software Engineer", "Application Developer", "Competitive Programmer"],
        duration: "10 Weeks",
        fees: "₹3,999"
    },

    "Artificial Intelligence": {
        description: "Explore intelligent systems and AI technologies.",
        about: "Learn the fundamentals of Artificial Intelligence and how machines can perform tasks that require human-like intelligence.",
        demand: "AI is increasingly used in healthcare, education, business automation and many other industries.",
        why: "It gives you an introduction to intelligent technologies and emerging career opportunities.",
        skills: ["AI Fundamentals", "Search Algorithms", "Knowledge Representation", "Neural Networks", "AI Applications"],
        curriculum: ["Introduction to AI", "Problem Solving and Search", "Knowledge Representation", "Machine Learning Basics", "Neural Networks Introduction", "AI Applications", "Mini Project"],
        careers: ["AI Developer", "AI Engineer (Entry-Level)", "AI Research Assistant", "Software Developer"],
        duration: "8 Weeks",
        fees: "₹4,499"
    },

    "Machine Learning": {
        description: "Understand how machines learn from data.",
        about: "Explore machine learning concepts and learn how to train models using data.",
        demand: "Machine learning is used in recommendation systems, fraud detection, forecasting and intelligent applications.",
        why: "It helps you build a foundation for AI, data science and predictive analytics.",
        skills: ["ML Basics", "Python", "Supervised Learning", "Unsupervised Learning", "Model Evaluation"],
        curriculum: ["Introduction to ML", "Python for ML", "Data Preparation", "Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Mini Project"],
        careers: ["Junior ML Engineer", "Data Analyst", "ML Developer", "AI Developer"],
        duration: "10 Weeks",
        fees: "₹4,499"
    },

    "Data Science": {
        description: "Learn to analyse data and discover useful insights.",
        about: "Learn how to collect, process, analyse and visualize data to understand patterns and trends.",
        demand: "Organizations use data to make informed decisions, creating demand for data analysis and data science skills.",
        why: "It combines programming, statistics and analytical thinking to solve real-world problems.",
        skills: ["Python", "Data Analysis", "Pandas", "Data Visualization", "Statistics"],
        curriculum: ["Introduction to Data Science", "Python Fundamentals", "Data Analysis with Pandas", "Data Cleaning", "Data Visualization", "Statistics Basics", "Data Project"],
        careers: ["Data Analyst", "Junior Data Scientist", "Business Analyst", "Data Associate"],
        duration: "10 Weeks",
        fees: "₹4,299"
    },

    "Full Stack Development": {
        description: "Learn both frontend and backend web development.",
        about: "Understand how to develop complete web applications, including user interfaces and server-side functionality.",
        demand: "Companies need developers who understand both frontend and backend technologies to build complete applications.",
        why: "You can develop end-to-end projects and build a versatile web development portfolio.",
        skills: ["HTML", "CSS", "JavaScript", "Frontend Development", "Backend Basics", "Database Fundamentals"],
        curriculum: ["HTML and CSS", "JavaScript Fundamentals", "Frontend Development", "Backend Introduction", "Database Basics", "Connecting Frontend and Backend", "Full Stack Project"],
        careers: ["Full Stack Developer", "Frontend Developer", "Backend Developer", "Web Application Developer"],
        duration: "12 Weeks",
        fees: "₹4,500"
    }

};



// Select all View Details buttons
const detailButtons = document.querySelectorAll(".course-card a");

// Function to display list items
function displayList(elementId, items) {
    const list = document.getElementById(elementId);
    list.innerHTML = "";

    items.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

// Handle View Details button clicks
detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".course-card");
        const courseName = card.querySelector("h5").textContent.trim();
        const details = courseDetails[courseName];
        document.getElementById("course-details").classList.remove("d-none");

        if (!details) {
            console.error("Course details not found:", courseName);
            return;
        }

        document.getElementById("detailTitle").textContent = courseName;

        document.getElementById("detailDescription").textContent =
            details.description;

        document.getElementById("detailAbout").textContent =
            details.about;

        document.getElementById("detailDemand").textContent =
            details.demand;

        document.getElementById("detailWhy").textContent =
            details.why;

        displayList("detailSkills", details.skills);
        displayList("detailCurriculum", details.curriculum);
        displayList("detailCareers", details.careers);

        document.getElementById("detailDuration").textContent =
            details.duration + " | Fees: " + details.fees;

        document.getElementById("course-details").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});
