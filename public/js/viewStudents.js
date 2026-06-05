async function loadStudents() {
    const response = await fetch("/students");
    const students = await response.json();

    const tableBody = document.getElementById("studentBody");
    const sortValue = document.getElementById("sortSelect").value;

    if (sortValue === "percentageAsc") {
        students.sort((a, b) => a.percentage - b.percentage);
    } else if (sortValue === "percentageDesc") {
        students.sort((a, b) => b.percentage - a.percentage);
    } else if (sortValue === "rollNoAsc") {
        students.sort((a, b) => a.rollNo - b.rollNo);
    } else if (sortValue === "rollNoDesc") {
        students.sort((a, b) => b.rollNo - a.rollNo);
    }

    tableBody.innerHTML = "";

    students.forEach(student => {
        tableBody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.rollNo}</td>
            <td>${student.mark1}</td>
            <td>${student.mark2}</td>
            <td>${student.mark3}</td>
            <td>${student.total}</td>
            <td>${student.percentage.toFixed(0)} %</td>
            <td>${student.grade}</td>
        </tr>
        `
    })
}

loadStudents();