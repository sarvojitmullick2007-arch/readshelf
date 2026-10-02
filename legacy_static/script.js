/* ================= THEME TOGGLE ================= */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    if (themeToggle) {
        themeToggle.innerHTML = isDark
            ? '<span class="theme-icon">☀️</span><span class="theme-text">Light</span>'
            : '<span class="theme-icon">🌙</span><span class="theme-text">Dark</span>';
    }

    localStorage.setItem("readshelf-theme", theme);
}

function initializeTheme() {

    const storedTheme = localStorage.getItem("readshelf-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    applyTheme(storedTheme || (prefersDark ? "dark" : "light"));
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
        applyTheme(nextTheme);
    });
}

initializeTheme();


/* ================= MODAL ================= */

function openModal(type) {

    const modal = document.getElementById("modal");

    modal.classList.add("active");

    switchForm(type);
}


function closeModal() {

    document
        .getElementById("modal")
        .classList.remove("active");
}


function switchForm(type) {

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (type === "login") {

        loginForm.style.display = "block";
        signupForm.style.display = "none";

    } else {

        loginForm.style.display = "none";
        signupForm.style.display = "block";

    }
}


/* Close modal when clicking outside */

document
    .getElementById("modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal();
        }

    });


/* ================= LOGIN ================= */

function login(event) {

    event.preventDefault();

    alert(
        "Login successful! Backend authentication can be connected here."
    );

    closeModal();
}


/* ================= SIGNUP ================= */

function signup(event) {

    event.preventDefault();

    alert(
        "Account created successfully! Connect this form to your database/backend."
    );

    closeModal();
}


/* ================= SEARCH ================= */

function searchBooks() {

    const input =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const books =
        document.querySelectorAll(".book-card");

    if (input === "") {

        books.forEach(book => {
            book.style.display = "block";
        });

        return;
    }

    books.forEach(book => {

        const title =
            book.dataset.title.toLowerCase();

        const author =
            book.dataset.author.toLowerCase();

        if (
            title.includes(input) ||
            author.includes(input)
        ) {

            book.style.display = "block";

        } else {

            book.style.display = "none";

        }

    });

    document
        .getElementById("books")
        .scrollIntoView({
            behavior: "smooth"
        });
}


/* Search using Enter */

document
    .getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchBooks();
        }

    });


/* ================= EXPLORE BOOKS ================= */

function scrollToBooks() {

    document
        .getElementById("books")
        .scrollIntoView({
            behavior: "smooth"
        });
}


/* ================= VIEW BOOK ================= */

function openBook(bookName) {

    alert(
        "Opening: " + bookName +
        "\n\nA complete book details page can be connected here."
    );
}


/* ================= VIEW ALL ================= */

function showAllBooks() {

    const books =
        document.querySelectorAll(".book-card");

    books.forEach(book => {
        book.style.display = "block";
    });

    alert(
        "More books can be loaded here from your database/API."
    );
}