// SHELTER SETTINGS

const SHELTER_CAPACITY = 200;

// Safely escape text typed by users before it is shown on the page.
function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// DASHBOARD NAVIGATION

function showSection(sectionId) {

    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("evacuees").classList.add("hidden");
    document.getElementById("occupancy").classList.add("hidden");
    document.getElementById("inventory").classList.add("hidden");
    document.getElementById("requests").classList.add("hidden");
    document.getElementById("reports").classList.add("hidden");

    document.getElementById(sectionId).classList.remove("hidden");
}

document.getElementById("dashboardBtn").addEventListener("click", function() {
    showSection("dashboard");
});

document.getElementById("evacueesBtn").addEventListener("click", function() {
    showSection("evacuees");
});

document.getElementById("occupancyBtn").addEventListener("click", function() {
    showSection("occupancy");
});

document.getElementById("inventoryBtn").addEventListener("click", function() {
    showSection("inventory");
});

document.getElementById("requestsBtn").addEventListener("click", function() {
    showSection("requests");
});

document.getElementById("reportsBtn").addEventListener("click", function() {
    showSection("reports");
});

//EVACUEE REGISTRATION

let evacuees = [];
let totalEvacuees = 0;

function registerEvacuee() {

    let name = document.getElementById("evacueeName").value.trim();

    let household = Number(
        document.getElementById("householdSize").value
    );

    let assistance = document.getElementById("assistance").value.trim();

    if (name === "" || household < 1 || !Number.isInteger(household)) {

        alert("Please enter a valid name and household size.");

    }

    else if (totalEvacuees + household > SHELTER_CAPACITY) {

        alert("Not enough available shelter spaces!");

    }

    else {

        let evacuee = {
            name: name,
            household: household,
            assistance: assistance
        };

        evacuees.push(evacuee);

        totalEvacuees = totalEvacuees + household;

        displayEvacuees();

        document.getElementById("evacueeForm").reset();

        alert("Evacuee registered successfully!");
    }
}


function displayEvacuees() {

    let output = "";

    for (let i = 0; i < evacuees.length; i++) {

        output += "<p>";
        output += "Name: " + escapeHTML(evacuees[i].name) + "<br>";
        output += "Household Size: " + evacuees[i].household + "<br>";
        output += "Special Assistance: " + escapeHTML(evacuees[i].assistance || "None");
        output += "</p><hr>";

    }

    document.getElementById("evacueeList").innerHTML = output;

    updateOccupancy();
}


document.getElementById("evacueeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    registerEvacuee();

});

// OCCUPANCY MANAGEMENT

function updateOccupancy() {

    let available = SHELTER_CAPACITY - totalEvacuees;

    document.getElementById("evacueeCount").innerHTML = totalEvacuees;

    document.getElementById("occupancyCount").innerHTML = totalEvacuees;

    document.getElementById("availableSpaces").innerHTML = available;

    document.getElementById("occupancyAvailable").innerHTML = available;

    if (available === 0) {

        document.getElementById("shelterStatus").innerHTML =
            "Shelter Status: FULL";

    }

    else {

        document.getElementById("shelterStatus").innerHTML =
            "Shelter Status: Available";

    }
}


function recordDeparture() {

    let departure = Number(
        document.getElementById("departureCount").value
    );

    if (departure < 1 || !Number.isInteger(departure)) {

        alert("Enter a valid departure number.");

    }

    else if (departure > totalEvacuees) {

        alert("Departure number cannot exceed current occupancy.");

    }

    else {

        totalEvacuees = totalEvacuees - departure;

        // Remove people from the latest registered households first.
        while (departure > 0 && evacuees.length > 0) {

            let last = evacuees.length - 1;

            if (evacuees[last].household <= departure) {

                departure = departure - evacuees[last].household;

                evacuees.pop();

            }

            else {

                evacuees[last].household =
                    evacuees[last].household - departure;

                departure = 0;

            }
        }

        displayEvacuees();

        document.getElementById("departureCount").value = "";

        alert("Departure recorded successfully!");

    }
}


document.getElementById("departureBtn").addEventListener("click", recordDeparture);

// INVENTORY MANAGEMENT

let inventory = [];

function displayInventory() {

    let output = "";

    for (let i = 0; i < inventory.length; i++) {

        output += "<p>";
        output += escapeHTML(inventory[i].name) + ": ";
        output += inventory[i].quantity;
        output += "</p>";

    }

    document.getElementById("inventoryList").innerHTML = output;
}


document.getElementById("inventoryForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("supplyName").value;

    let quantity = Number(
        document.getElementById("supplyQuantity").value
    );

    if (quantity < 1 || !Number.isInteger(quantity)) {

        alert("Enter a valid quantity.");

        return;

    }

    let found = false;

    for (let i = 0; i < inventory.length; i++) {

        if (inventory[i].name === name) {

            inventory[i].quantity = inventory[i].quantity + quantity;

            found = true;

        }
    }

    if (found === false) {

        let item = {
            name: name,
            quantity: quantity
        };

        inventory.push(item);

    }

    displayInventory();

    document.getElementById("inventoryForm").reset();

    alert("Inventory updated successfully!");

});

// SUPPLY REQUESTS

document.getElementById("requestForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let supply = document.getElementById("requestedSupply").value;

    let quantity = document.getElementById("requestedQuantity").value;

    let reason = document.getElementById("requestReason").value;

    document.getElementById("requestMessage").innerHTML =
        "<p>Supply request submitted successfully!</p>" +
        "<p>Supply: " + escapeHTML(supply) + "</p>" +
        "<p>Quantity: " + escapeHTML(quantity) + "</p>" +
        "<p>Reason: " + escapeHTML(reason) + "</p>";

    document.getElementById("requestForm").reset();

});


// SHELTER REPORTS

document.getElementById("reportForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let category = document.getElementById("reportCategory").value;

    let details = document.getElementById("reportDetails").value;

    document.getElementById("reportMessage").innerHTML =
        "<p>Report submitted successfully!</p>" +
        "<p>Category: " + escapeHTML(category) + "</p>" +
        "<p>Details: " + escapeHTML(details) + "</p>";

    document.getElementById("reportForm").reset();

});


// Show the starting capacity numbers when the page loads.
document.getElementById("shelterCapacity").textContent = SHELTER_CAPACITY;
updateOccupancy();
