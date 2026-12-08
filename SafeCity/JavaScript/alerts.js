// Show the details of an alert when it is clicked.
const alerts = document.querySelectorAll("article");

alerts.forEach(function (alertCard) {
    alertCard.addEventListener("click", function () {
        const title = alertCard.querySelector("h2").textContent;
        const message = alertCard.querySelectorAll("p")[1].textContent;
        const alertMessage = title + "\n\n" + message;

        window.alert(alertMessage);
    });
});
