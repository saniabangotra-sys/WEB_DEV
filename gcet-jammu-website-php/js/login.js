// ============================================================
// login.js - Student Login & Forgot Password Logic
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    // --- PART A: LOGIN PAGE LOGIC ---
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        const identifierInput = document.getElementById("login-identifier");
        const passwordInput = document.getElementById("login-password");
        const rememberCheckbox = document.getElementById("remember-me");

        // Pre-fill identifier if "Remember Me" was saved earlier
        const rememberedUser = localStorage.getItem("gcet_remembered_user");
        if (rememberedUser) {
            identifierInput.value = rememberedUser;
            rememberCheckbox.checked = true;
        }

        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const identifier = identifierInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            if (!identifier || !password) {
                showAlert("login-alert", "Please enter both your Email / Roll Number and Password.", "error");
                return;
            }

            // Verify against stored records in localStorage using Array.find()
            const students = getStudents();
            const matchedStudent = students.find(
                (s) =>
                    (s.email.toLowerCase() === identifier || s.rollNumber.toLowerCase() === identifier) &&
                    s.password === password
            );

            if (!matchedStudent) {
                showAlert("login-alert", "Invalid credentials! Please check your Email/Roll Number and Password.", "error");
                return;
            }

            // Handle Remember Me checkbox
            if (rememberCheckbox.checked) {
                localStorage.setItem("gcet_remembered_user", identifierInput.value.trim());
            } else {
                localStorage.removeItem("gcet_remembered_user");
            }

            // Store active session in sessionStorage
            sessionStorage.setItem("gcet_logged_in_student", JSON.stringify(matchedStudent));

            showAlert("login-alert", `Welcome, ${matchedStudent.fullName}! Redirecting to dashboard...`, "success");

            setTimeout(() => {
                window.location.href = "portal/dashboard.html";
            }, 1000);
        });
    }

    // --- PART B: FORGOT PASSWORD PAGE LOGIC ---
    const forgotForm = document.getElementById("forgot-form");
    if (forgotForm) {
        const emailInput = document.getElementById("forgot-email");
        const newPassInput = document.getElementById("forgot-new-password");
        const confirmPassInput = document.getElementById("forgot-confirm-password");

        forgotForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = emailInput.value.trim().toLowerCase();
            const newPassword = newPassInput.value;
            const confirmPassword = confirmPassInput.value;

            if (!email || !newPassword || !confirmPassword) {
                showAlert("forgot-alert", "Please fill in all fields.", "error");
                return;
            }

            if (!isValidEmail(email)) {
                showAlert("forgot-alert", "Please enter a valid email address.", "error");
                return;
            }

            if (newPassword.length < 6) {
                showAlert("forgot-alert", "New password must be at least 6 characters long.", "error");
                return;
            }

            if (newPassword !== confirmPassword) {
                showAlert("forgot-alert", "New password and Confirm password do not match.", "error");
                return;
            }

            const students = getStudents();
            const studentIndex = students.findIndex((s) => s.email.toLowerCase() === email);

            if (studentIndex === -1) {
                showAlert("forgot-alert", "No student account found with this email address.", "error");
                return;
            }

            students[studentIndex].password = newPassword;
            saveStudents(students);

            showAlert("forgot-alert", "Password reset successful! You can now log in with your new password.", "success");
            forgotForm.reset();
        });
    }
});
