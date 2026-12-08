
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullname").value;
    const email = document.getElementById("reg-email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const password = document.getElementById("new-password").value;
    const role = document.getElementById("user-role").value;

    if (name === "" || email === "" || phone === "" || address === "" || password === "" || role === "") {
        alert("Please fill in all fields.");
    }
    else if (password.length < 6) {
        alert("Password must be at least 6 characters.");
    }
    else {
        alert("Registration successful! Welcome to SafeCity.");
        form.reset();
    }
});
