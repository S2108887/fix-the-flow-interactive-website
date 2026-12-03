const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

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
        setupFavouriteButtonsForPlant(card)

    }

}

function setupFavouriteButtonsForPlant(card) {
    const plantId = card.dataset.plantId;

    const addButton = card.querySelector("button:nth-of-type(1)")
    const removeButton = card.querySelector("button:nth-of-type(2)")

    if (favouritePlants[plantId]) {
        card.classList.add("favoriet")
        addButton.toggleAttribute("hidden", true)
    }
    else {
        removeButton.toggleAttribute("hidden", true)
    }

    addButton.addEventListener("click", () => addFavouritePlant(plantId, addButton, removeButton))
    removeButton.addEventListener("click", () => removeFavouritePlant(plantId, addButton, removeButton))
}

function addFavouritePlant(plantId, addButton, removeButton) {
    addButton.parentElement.classList.add("favoriet")
    removeButton.toggleAttribute("hidden", false)
    addButton.toggleAttribute("hidden", true)

    storeFavouritePlant(plantId)

    //TODO: favorieten-link-interactie
}

function removeFavouritePlant(plantId, addButton, removeButton) {
    addButton.parentElement.classList.remove("favoriet")
    removeButton.toggleAttribute("hidden", true)
    addButton.toggleAttribute("hidden", false)

    unstoreFavouritePlant(plantId)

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