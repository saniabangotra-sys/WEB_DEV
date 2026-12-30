// ============================================================
// dashboard.js - Portal Session Guard & Logout Helper
// ============================================================
const getActiveSession = () => {
    const raw = sessionStorage.getItem("gcet_logged_in_student");
    if (!raw) {
        window.location.href = "../login.html";
        return null;
    }
    return JSON.parse(raw);
};

const logoutStudent = () => {
    if (!confirm("Are you sure you want to log out?")) return;
    sessionStorage.removeItem("gcet_logged_in_student");
    window.location.href = "../login.html";
};

document.addEventListener("DOMContentLoaded", () => {
    const student = getActiveSession();
    if (!student) return;

    const banner = document.getElementById("welcome-banner");
    if (banner) {
        banner.textContent = `Welcome back, ${student.fullName}!`;
    }

    const headerName = document.getElementById("header-student-name");
    const headerBranch = document.getElementById("header-student-branch");
    const avatarEl = document.getElementById("student-avatar");

    if (headerName) headerName.textContent = student.fullName;
    if (headerBranch) headerBranch.textContent = `B.Tech ${student.branch} | Semester ${student.semester}`;
    if (avatarEl) {
        avatarEl.textContent = student.fullName
            .split(" ")
            .map((p) => p[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    }
});
