// ============================================================
// register.js - Student Registration Workflow
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("register-form");
    const fullNameInput = document.getElementById("fullName");
    const rollInput = document.getElementById("rollNumber");
    const emailInput = document.getElementById("email");
    const mobileInput = document.getElementById("mobile");
    const branchInput = document.getElementById("branch");
    const semesterInput = document.getElementById("semester");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirmPassword");
    const strengthDisplay = document.getElementById("password-strength");

    // Live Character Counter on Full Name
    fullNameInput.addEventListener("input", () => {
        updateCharCounter("fullName", "name-counter", 40);
        const err = document.getElementById("err-name");
        err.textContent = fullNameInput.value.trim().length < 3 ? "Name must be at least 3 characters." : "";
    });

    // Live Roll Number Validation
    rollInput.addEventListener("input", () => {
        const err = document.getElementById("err-roll");
        err.textContent = !ROLL_REGEX.test(rollInput.value.trim()) ? "Enter a valid numeric Roll Number." : "";
    });

    // Live Email Validation
    emailInput.addEventListener("input", () => {
        const err = document.getElementById("err-email");
        err.textContent = !isValidEmail(emailInput.value) ? "Enter a valid email address." : "";
    });

    // Live Mobile Number Validation
    mobileInput.addEventListener("input", () => {
        updateCharCounter("mobile", "mobile-counter", 10);
        const err = document.getElementById("err-mobile");
        err.textContent = !isValidMobile(mobileInput.value) ? "Mobile number must be exactly 10 digits." : "";
    });

    // Live Password Strength Indicator
    passwordInput.addEventListener("input", () => {
        const val = passwordInput.value;
        if (!val) {
            strengthDisplay.textContent = "";
            return;
        }
        const result = checkPasswordStrength(val);
        strengthDisplay.textContent = `Password Strength: ${result.label}`;
        strengthDisplay.className = `strength-box ${result.className}`;
    });

    // Live Confirm Password Match Check
    confirmInput.addEventListener("input", () => {
        const err = document.getElementById("err-confirm");
        err.textContent = confirmInput.value !== passwordInput.value ? "Passwords do not match." : "";
    });

    // Form Submit Handler
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = fullNameInput.value.trim();
        const rollNumber = rollInput.value.trim();
        const email = emailInput.value.trim().toLowerCase();
        const mobile = mobileInput.value.trim();
        const branch = branchInput.value;
        const semester = semesterInput.value;
        const genderEl = document.querySelector('input[name="gender"]:checked');
        const password = passwordInput.value;
        const confirmPassword = confirmInput.value;

        // 1. Required fields check
        if (!fullName || !rollNumber || !email || !mobile || !branch || !semester || !genderEl || !password || !confirmPassword) {
            showAlert("register-alert", "Please fill in all required fields.", "error");
            return;
        }

        // 2. Format validations
        if (!ROLL_REGEX.test(rollNumber)) {
            showAlert("register-alert", "Roll Number must contain only digits.", "error");
            return;
        }

        if (!isValidEmail(email)) {
            showAlert("register-alert", "Please enter a valid email address.", "error");
            return;
        }

        if (!isValidMobile(mobile)) {
            showAlert("register-alert", "Mobile number must be exactly 10 digits.", "error");
            return;
        }

        if (password.length < 6) {
            showAlert("register-alert", "Password must be at least 6 characters long.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showAlert("register-alert", "Password and Confirm Password do not match.", "error");
            return;
        }

        // 3. Duplicate Check using Array.find()
        const students = getStudents();
        const duplicate = students.find(
            (student) => student.email.toLowerCase() === email || student.rollNumber === rollNumber
        );

        if (duplicate) {
            showAlert("register-alert", "A student with this Email Address or Roll Number is already registered!", "error");
            return;
        }

        // 4. Create new student object and store in localStorage
        const newStudent = {
            fullName,
            rollNumber,
            email,
            mobile,
            branch,
            semester,
            gender: genderEl.value,
            password
        };

        students.push(newStudent);
        saveStudents(students);

        // 5. Show success message and redirect to login page
        showAlert("register-alert", "Registration successful! Redirecting you to the Student Login page...", "success");
        form.reset();
        strengthDisplay.textContent = "";

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1800);
    });
});
