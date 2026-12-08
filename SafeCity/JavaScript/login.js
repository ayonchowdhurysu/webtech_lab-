const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

     if (email === "" || password === "" || role === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (role === "Emergency Coordinator") {
        window.location.href = "coordinator.html";
    }
    else if (role === "Rescue Team Member") {
        window.location.href = "rescue-team.html";
    }
    else if (role === "Shelter Manager") {
        window.location.href = "shelter-manager.html";
    }
    else if (role === "Citizen") {
        window.location.href = "citizen.html";
    }
    else {
        alert("Please select a valid role.");
    }
});

// This prototype has no real accounts, so explain how a reset would work.
document.getElementById("forgot-password").addEventListener("click", function (event) {
    event.preventDefault();
    alert("Password reset is not available in this prototype. In the full system, a reset link would be sent to your registered email address.");
});
