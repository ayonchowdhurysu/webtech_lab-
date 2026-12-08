const forms = document.querySelectorAll("form");
const tables = document.querySelectorAll("table");


forms[0].addEventListener("submit", function (event) {
    event.preventDefault();
    const selectedArea = document.getElementById("neighborhood").value;
    const rows = tables[0].querySelectorAll("tbody tr");

    rows.forEach(function (row) {
        const areaName = row.cells[0].textContent;
        row.style.backgroundColor = (areaName === selectedArea) ? "#fef08a" : "";
    });
});


let nextRequestId = 206;

forms[1].addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("citizen-name").value.trim();
    const location = document.getElementById("help-location").value.trim();
    const people = Number(document.getElementById("people-count").value);
    const needType = document.getElementById("need-type").value;

    if (name === "" || location === "" || people < 1 || !Number.isInteger(people)) {
        alert("Please enter your name, location and a valid number of people.");
        return;
    }

    const tbody = tables[1].querySelector("tbody");
    const newRow = tbody.insertRow();
    const values = ["HR-" + nextRequestId++, name, location, people, needType, "Pending"];

    // textContent is used so typed text is never treated as HTML.
    values.forEach(function (value) {
        newRow.insertCell().textContent = value;
    });

    alert("Help request submitted!");
    forms[1].reset();
});


forms[2].addEventListener("submit", function (event) {
    event.preventDefault();
    const selfSafe = forms[2].elements["self-safe"].checked;
    const familySafe = forms[2].elements["family-safe"].checked;

    if (!selfSafe && !familySafe) {
        alert("Please check at least one box before submitting.");
    } else {
        alert("Safety status confirmed. Thank you!");
    }
});