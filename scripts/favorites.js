/*Bepaalde delen van dit script zijn een herhaling van garden-area.js. Ik had die beter naar
een centrale plaats kunnen verplaatsen.
*/
const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
let favoritePlants = loadFavouritePlants()

console.log(`favorite plants: ${JSON.stringify(favoritePlants)}`)

for (const card of document.querySelectorAll(".plantenkaart")) {
    const plantId = card.dataset.plantId
    if(favoritePlants[plantId]) {
        card.hidden = false
    }

    const button = card.querySelector("button")
    button.addEventListener("click", () => removeFavoritePlant(card))

}

function loadFavouritePlants() {
    let storage = localStorage.getItem(STORAGE_FAVOURITE_PLANTS)
    if (storage) {
        return JSON.parse(storage)
    }
    return {}
}

function removeFavoritePlant(card) {
    const plantId = card.dataset.plantId
    console.log(`Removing ${plantId}`)
    unstoreFavouritePlant(plantId)
    card.hidden = true
}

function unstoreFavouritePlant(plantId) {
    if (favoritePlants[plantId]) {
        favoritePlants[plantId] = undefined
        localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favoritePlants))
    }
}