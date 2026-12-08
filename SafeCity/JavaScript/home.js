// Show the details of a district when its risk card is clicked.
const riskCards = document.querySelectorAll(".risk-card");

riskCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const area = card.querySelector("h3").textContent;
        const paragraphs = card.querySelectorAll("p");
        const hazard = paragraphs[0].textContent;
        const risk = card.querySelector("h4").textContent;
        const notice = paragraphs[1].textContent;

        alert(
            "Area: " + area +
            "\n" + hazard +
            "\nRisk Level: " + risk +
            "\nNotice: " + notice
        );
    });
});
