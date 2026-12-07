function searchSport() {
    let input = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let cards = document.querySelectorAll(".sport-card");
    let message = document.getElementById("message");
    let found = 0;

    cards.forEach(function(card) {
        let sport = card.innerText.toLowerCase();

        if (sport.includes(input)) {
            card.style.display = "";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    if (found === 0) {
        message.innerText = "No sports found. Please try again.";
    } else {
        message.innerText = found + " sport(s) found.";
    }
}

function showAll() {
    let cards = document.querySelectorAll(".sport-card");

    cards.forEach(function(card) {
        card.style.display = "";
    });

    document.getElementById("searchInput").value = "";
    document.getElementById("message").innerText = "";
}