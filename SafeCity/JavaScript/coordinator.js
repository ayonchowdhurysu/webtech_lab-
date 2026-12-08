const buttons = document.querySelectorAll("button");

buttons[0].addEventListener("click", function() {
    const scenario = document.getElementById("scenario").value;
    const speed = document.getElementById("speed").value;

    alert(scenario + " scenario started at " + speed + " speed.");
});

buttons[1].addEventListener("click", function() {
    alert("Scenario paused.");
});

buttons[2].addEventListener("click", function() {
    alert("Scenario options reset.");
});

const forms = document.querySelectorAll("form");

forms[1].addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("shelter-name").value;
    const capacity = document.getElementById("capacity").value;
    const food = document.getElementById("food-stock").value;

    if (name === "" || capacity === "" || food === "") {
        alert("Please fill in all shelter details.");
    }
    else {
        alert("Shelter details saved successfully!");
        forms[1].reset();
    }
});

const roadButtons = document.querySelectorAll("tbody tr button");

// Road buttons toggle between Open and Closed each time they are clicked.
function toggleRoad() {
    const statusCell = this.parentElement.previousElementSibling;

    if (statusCell.textContent === "Closed") {
        statusCell.textContent = "Open";
        this.textContent = "Close";
    }
    else {
        statusCell.textContent = "Closed";
        this.textContent = "Reopen";
    }
}

roadButtons[0].addEventListener("click", toggleRoad);
roadButtons[1].addEventListener("click", toggleRoad);

const approveButton = roadButtons[2];

approveButton.addEventListener("click", function() {
    this.parentElement.previousElementSibling.textContent = "Approved";
    this.textContent = "Approved";
    this.disabled = true;

    alert("Rescue team approved!");
});
