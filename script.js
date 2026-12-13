
const searchInput = document.getElementById("searchInput");
const courseCards = document.querySelectorAll(".course-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function filterCourses() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    courseCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            title.includes(searchText) || description.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" || category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterCourses);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterCourses();
    });
});

function enroll(courseName) {
    document.getElementById("studentCourse").value = courseName;
    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value;
        const course = document.getElementById("studentCourse").value;

        document.getElementById("formMessage").textContent =
            `Thank you, ${name}! You have successfully registered for ${course}.`;

        this.reset();
    });
