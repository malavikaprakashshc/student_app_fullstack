function goToAddStudent() {
    window.location.href = "/addStudent"
}

function goToViewStudent() {
    window.location.href = "/viewStudents"
}

window.onload = function () {
    const path = window.location.pathname;

    const addBtn = document.getElementById("addBtn");
    const viewBtn = document.getElementById("viewBtn");

    if (path.includes("addStudent")) {
        addBtn.classList.add("active");
    }

    if (path.includes("viewStudents")) {
        viewBtn.classList.add("active");
    }
}

function logout() {
    window.location.href = "/logout";
}