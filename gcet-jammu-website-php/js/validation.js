// ============================================================
// validation.js - Shared Validation & UI Helper Functions
// ============================================================

// 1. Regular Expressions for Input Validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10}$/;
const ROLL_REGEX = /^[0-9]{2,10}$/;

// 2. Check Email Format using Regex
const isValidEmail = (email) => EMAIL_REGEX.test(email.trim());

// 3. Check 10-Digit Mobile Number using Regex
const isValidMobile = (mobile) => MOBILE_REGEX.test(mobile.trim());

// 4. Check Password Strength (Weak, Medium, Strong)
const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password.length < 6 || score <= 1) {
        return { label: "Weak", className: "strength-weak" };
    } else if (score === 2 || score === 3) {
        return { label: "Medium", className: "strength-medium" };
    } else {
        return { label: "Strong", className: "strength-strong" };
    }
};

// 5. Show / Hide Password Toggle
const togglePasswordVisibility = (inputId, buttonEl) => {
    const input = document.getElementById(inputId);
    if (!input) return;

    if (input.type === "password") {
        input.type = "text";
        buttonEl.textContent = "Hide";
    } else {
        input.type = "password";
        buttonEl.textContent = "Show";
    }
};

// 6. Live Character Counter
const updateCharCounter = (inputId, counterId, maxLen) => {
    const input = document.getElementById(inputId);
    const counter = document.getElementById(counterId);
    if (input && counter) {
        counter.textContent = `${input.value.length}/${maxLen}`;
    }
};

// 7. Show Status Alert Box (Success or Error)
const showAlert = (boxId, message, type) => {
    const box = document.getElementById(boxId);
    if (!box) return;
    box.textContent = message;
    box.className = `status-alert ${type}`;
};

// 8. Dark / Light Theme Icon Toggle using localStorage
const applySavedTheme = () => {
    const savedTheme = localStorage.getItem("gcet_theme");
    const themeBtn = document.getElementById("theme-toggle");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeBtn) {
            themeBtn.innerHTML = "&#9728;";
            themeBtn.title = "Switch to Light Mode";
            themeBtn.setAttribute("aria-label", "Switch to Light Mode");
        }
    } else {
        document.body.classList.remove("dark-mode");
        if (themeBtn) {
            themeBtn.innerHTML = "&#9790;";
            themeBtn.title = "Switch to Dark Mode";
            themeBtn.setAttribute("aria-label", "Switch to Dark Mode");
        }
    }
};

const toggleTheme = () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("gcet_theme", isDark ? "dark" : "light");
    applySavedTheme();
};

// 9. Get & Save Student Array in localStorage (Pre-seeded with Sania Bangotra)
const getStudents = () => {
    const raw = localStorage.getItem("gcet_students");
    if (!raw) {
        const defaultStudents = [
            {
                fullName: "Sania Bangotra",
                rollNumber: "1001",
                email: "sb@university.edu",
                mobile: "9876543210",
                branch: "CSE",
                semester: "3rd",
                gender: "Female",
                password: "Demo@123"
            }
        ];
        localStorage.setItem("gcet_students", JSON.stringify(defaultStudents));
        return defaultStudents;
    }
    return JSON.parse(raw);
};

const saveStudents = (studentsArray) => {
    localStorage.setItem("gcet_students", JSON.stringify(studentsArray));
};

document.addEventListener("DOMContentLoaded", applySavedTheme);
