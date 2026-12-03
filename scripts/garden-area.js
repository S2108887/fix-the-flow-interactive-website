const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

const BUTTON_TEXT_ADD = "Toevoegen aan favorieten"
const BUTTON_TEXT_REMOVE = "Verwijderen uit favorieten"

setupFavouriteButtons()

function loadFavouritePlants() {
    let storage = localStorage.getItem(STORAGE_FAVOURITE_PLANTS)
    if (storage) {
        return JSON.parse(storage)
    }
    return {}
}

function setupFavouriteButtons() {
    for (const card of document.querySelectorAll(".plantenkaart")) {
        setupFavouriteButtonForPlant(card)

    }

}

function setupFavouriteButtonForPlant(card) {
    const plantId = card.dataset.plantId;

    const button = card.querySelector("button")

    if (favouritePlants[plantId]) {
        card.classList.add("favoriet")
        button.textContent = BUTTON_TEXT_REMOVE
    }

    button.addEventListener("click", () => toggleFavouritePlant(plantId, button))
}

function toggleFavouritePlant(plantId, button) {
    if (button.parentElement.classList.toggle("favoriet")) {
        //De plant wordt een favoriet.

        button.textContent = BUTTON_TEXT_REMOVE
        storeFavouritePlant(plantId)
    }
    else {
        //De plant wordt niet meer een favoriet.

        button.textContent = BUTTON_TEXT_ADD
        unstoreFavouritePlant(plantId)
    }

    //TODO: favorieten-link-interactie
}

function storeFavouritePlant(plantId) {
    if (favouritePlants[plantId]) {
        return
    }

    favouritePlants[plantId] = 1
    localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favouritePlants))
}

function unstoreFavouritePlant(plantId) {
    if (favouritePlants[plantId]) {
        favouritePlants[plantId] = undefined
        localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favouritePlants))
    }
}