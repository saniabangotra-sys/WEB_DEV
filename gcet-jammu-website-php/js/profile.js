// ============================================================
// profile.js - View/Edit Student Profile & Change Password
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    const currentStudent = getActiveSession();
    if (!currentStudent) return;

    const renderProfileDetails = (student) => {
        const setVal = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        setVal("disp-name", student.fullName);
        setVal("disp-roll", student.rollNumber);
        setVal("disp-email", student.email);
        setVal("disp-mobile", student.mobile);
        setVal("disp-branch", student.branch);
        setVal("disp-semester", student.semester);
        setVal("disp-gender", student.gender || "Not Specified");

        const headerName = document.getElementById("header-student-name");
        const avatarEl = document.getElementById("student-avatar");
        if (headerName) headerName.textContent = student.fullName;
        if (avatarEl) {
            avatarEl.textContent = student.fullName
                .split(" ")
                .map((p) => p[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
        }
    };

    // --- PART A: PROFILE DISPLAY & EDIT PROFILE ---
    const editBtn = document.getElementById("edit-profile-btn");
    const cancelEditBtn = document.getElementById("cancel-edit-btn");
    const editCard = document.getElementById("edit-profile-card");
    const editForm = document.getElementById("edit-profile-form");

    if (document.getElementById("disp-name")) {
        renderProfileDetails(currentStudent);
    }

    if (editBtn && editCard && editForm) {
        editBtn.addEventListener("click", () => {
            document.getElementById("edit-name").value = currentStudent.fullName;
            document.getElementById("edit-email").value = currentStudent.email;
            document.getElementById("edit-mobile").value = currentStudent.mobile;
            editCard.style.display = "block";
        });

        cancelEditBtn.addEventListener("click", () => {
            editCard.style.display = "none";
        });

        editForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const updatedName = document.getElementById("edit-name").value.trim();
            const updatedEmail = document.getElementById("edit-email").value.trim().toLowerCase();
            const updatedMobile = document.getElementById("edit-mobile").value.trim();
            const alertBox = document.getElementById("profile-alert");

            if (!updatedName || updatedName.length < 3) {
                alertBox.textContent = "Full Name must be at least 3 characters.";
                alertBox.className = "portal-alert error";
                return;
            }

            if (!isValidEmail(updatedEmail)) {
                alertBox.textContent = "Please enter a valid email address.";
                alertBox.className = "portal-alert error";
                return;
            }

            if (!isValidMobile(updatedMobile)) {
                alertBox.textContent = "Mobile number must be exactly 10 digits.";
                alertBox.className = "portal-alert error";
                return;
            }

            const students = getStudents();
            const emailTaken = students.some(
                (s) => s.email.toLowerCase() === updatedEmail && s.rollNumber !== currentStudent.rollNumber
            );

            if (emailTaken) {
                alertBox.textContent = "This email address is already used by another student.";
                alertBox.className = "portal-alert error";
                return;
            }

            const idx = students.findIndex((s) => s.rollNumber === currentStudent.rollNumber);
            if (idx !== -1) {
                students[idx].fullName = updatedName;
                students[idx].email = updatedEmail;
                students[idx].mobile = updatedMobile;
                saveStudents(students);

                currentStudent.fullName = updatedName;
                currentStudent.email = updatedEmail;
                currentStudent.mobile = updatedMobile;
                sessionStorage.setItem("gcet_logged_in_student", JSON.stringify(currentStudent));

                renderProfileDetails(currentStudent);
                editCard.style.display = "none";

                alertBox.textContent = "Profile updated successfully!";
                alertBox.className = "portal-alert success";
            }
        });
    }

    // --- PART B: CHANGE PASSWORD PAGE ---
    const changePassForm = document.getElementById("change-password-form");
    if (changePassForm) {
        changePassForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const currentPass = document.getElementById("current-password").value;
            const newPass = document.getElementById("new-password").value;
            const confirmNewPass = document.getElementById("confirm-new-password").value;
            const alertBox = document.getElementById("change-pass-alert");

            if (!currentPass || !newPass || !confirmNewPass) {
                alertBox.textContent = "Please complete all password fields.";
                alertBox.className = "portal-alert error";
                return;
            }

            if (currentPass !== currentStudent.password) {
                alertBox.textContent = "Current password is incorrect.";
                alertBox.className = "portal-alert error";
                return;
            }

            if (newPass.length < 6) {
                alertBox.textContent = "New password must be at least 6 characters long.";
                alertBox.className = "portal-alert error";
                return;
            }

            if (newPass !== confirmNewPass) {
                alertBox.textContent = "New password and Confirm new password do not match.";
                alertBox.className = "portal-alert error";
                return;
            }

            const students = getStudents();
            const idx = students.findIndex((s) => s.rollNumber === currentStudent.rollNumber);
            if (idx !== -1) {
                students[idx].password = newPass;
                saveStudents(students);

                currentStudent.password = newPass;
                sessionStorage.setItem("gcet_logged_in_student", JSON.stringify(currentStudent));

                alertBox.textContent = "Password changed successfully!";
                alertBox.className = "portal-alert success";
                changePassForm.reset();
            }
        });
    }
});
