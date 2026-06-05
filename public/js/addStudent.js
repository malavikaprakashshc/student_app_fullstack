
async function addStudent() {
    const name = document.getElementById("name").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();
    const mark1 = document.getElementById("mark1").value.trim();
    const mark2 = document.getElementById("mark2").value.trim();
    const mark3 = document.getElementById("mark3").value.trim();
    const messageBox = document.getElementById("message");

    let isValid = validateFields();

    if (!isValid) {
        return;
    }

    console.log(name);
    console.log(rollNo);
    console.log(mark1);
    console.log(mark2);
    console.log(mark3);

    const response = await fetch("/student", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            rollNo,
            mark1,
            mark2,
            mark3
        })
    });

    const data = await response.json();

    //Success-Failure toast message
    messageBox.innerText = data.success ? `${data.message} | Grade = ${data.grade}` : data.message
    messageBox.style.color = data.success ? "green" : "red";
    messageBox.style.opacity = "1";

    if (data.success) {
        clearData();
        clearErrorData();
    } 

    setTimeout(() => {
        messageBox.innerText = "";
    }, 4000);

}

function validateFields() {

    clearErrorData();

    const name = document.getElementById("name").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();
    const mark1 = document.getElementById("mark1").value.trim();
    const mark2 = document.getElementById("mark2").value.trim();
    const mark3 = document.getElementById("mark3").value.trim();
    const messageBox = document.getElementById("message");

    let nameErr = document.getElementById("nameError")
    let rollNoErr = document.getElementById("rollNoError")
    let mark1Err = document.getElementById("mark1Error")
    let mark2Err = document.getElementById("mark2Error")
    let mark3Err = document.getElementById("mark3Error")

    let isValid = true;

    if (!name) {
        nameErr.innerText = "Name is required";
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(name)) {
        nameErr.innerText = "Name should only contain letters(A-Z)"
        isValid = false;
    }

    if (!rollNo) {
        rollNoErr.innerText = "Roll Number is required"
        isValid = false
    } else if (isNaN(rollNo)) {
        rollNoErr.innerText = "Roll Number should only contain numbers (0-9)"
         isValid = false
    } else if (rollNo.length !== 3) {
        rollNoErr.innerText = "Roll Number should be exactly 3 digits"
        isValid = false
    }

    if (!mark1) {
        mark1Err.innerText = "Mark 1 is required"
        isValid = false
    } else if (isNaN(mark1)) {
        mark1Err.innerText = "Mark should only contain numbers (0-9)"
        isValid = false
    } else if (Number(mark1) < 0 || Number(mark1) > 100) {
        mark1Err.innerText = "Mark should be between 0-100"
        isValid = false;
    }

    if (!mark2) {
        mark2Err.innerText = "Mark 2 is required"
        isValid = false
    } else if (isNaN(mark2)) {
        mark2Err.innerText = "Mark should only contain numbers (0-9)"
        isValid = false
    } else if (Number(mark2) < 0 || Number(mark2) > 100) {
        mark2Err.innerText = "Mark should be between 0-100"
        isValid = false;
    }

    if (!mark3) {
        mark3Err.innerText = "Mark 3 is required"
        isValid = false
    } else if (isNaN(mark3)) {
        mark3Err.innerText = "Mark should only contain numbers (0-9)"
        isValid = false
    } else if (Number(mark3) < 0 || Number(mark3) > 100) {
        mark3Err.innerText = "Mark should be between 0-100"
        isValid = false;
    }

    return isValid;
}

async function clearData() {
    clearErrorData();
    const name = document.getElementById("name").value = ""
    const rollNo = document.getElementById("rollNo").value = ""
    const mark1 = document.getElementById("mark1").value = ""
    const mark2 = document.getElementById("mark2").value = ""
    const mark3 = document.getElementById("mark3").value = ""
}

async function clearErrorData() {
    document.getElementById("nameError").innerText = "";
    document.getElementById("rollNoError").innerText = "";
    document.getElementById("mark1Error").innerText = "";
    document.getElementById("mark2Error").innerText = "";
    document.getElementById("mark3Error").innerText = "";
}

function formatName() {
    const input = document.getElementById("name");

    input.value = input.value
        .toLowerCase()
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");
}

function viewStudents() {
    window.location.href = "/viewStudents.html"
}
