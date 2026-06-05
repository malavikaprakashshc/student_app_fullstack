async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    console.log("username =",username);
    console.log("password =", password);
    
    const response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            username, password
        })
    });

    const data = await response.json();

    if (data.success) {
        window.location.replace('/addStudent')
    } else {
        document.getElementById("message")
        .innerText = "Invalid credentials"
    }
}
