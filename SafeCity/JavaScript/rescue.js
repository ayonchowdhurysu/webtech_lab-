var forms = document.querySelectorAll("form");
var statusForm = forms[0];
var availabilityForm = forms[1];
var reportForm = forms[2];
var supplyForm = forms[3];

function showMessage(form, text) {
    var oldMessage = form.nextElementSibling;
    if (oldMessage && oldMessage.className === "message") {
        oldMessage.remove();
    }

    var message = document.createElement("p");
    message.className = "message";
    message.textContent = text;
    form.after(message);
}

statusForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var mission = document.getElementById("mission").value;
    var status = document.getElementById("mission-status").value;

    var rows = document.querySelectorAll("tbody tr");
    for (var i = 0; i < rows.length; i++) {
        var cells = rows[i].querySelectorAll("td");
        if (cells[0].textContent === mission) {
            cells[4].textContent = status;
        }
    }

    showMessage(statusForm, mission + " status updated to " + status);
});

availabilityForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var availability = document.getElementById("availability").value;
    var area = document.getElementById("current-area").value;

    if (area === "") {
        showMessage(availabilityForm, "Please enter your current area.");
    } else {
        showMessage(availabilityForm, "Team is " + availability + " in " + area);
    }
});

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var area = document.getElementById("report-area").value;
    var hazard = document.getElementById("hazard").value;
    var rescued = document.getElementById("rescued").value;

    if (rescued === "") {
        rescued = 0;
    }

    showMessage(reportForm, "Report sent: " + hazard + " at " + area + ", " + rescued + " people rescued.");
    reportForm.reset();
});

supplyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var supply = document.getElementById("supply-type").value;
    var quantity = document.getElementById("supply-quantity").value;

    if (quantity === "") {
        showMessage(supplyForm, "Please enter a quantity.");
    } else {
        showMessage(supplyForm, "Requested " + quantity + " x " + supply);
        supplyForm.reset();
    }
});