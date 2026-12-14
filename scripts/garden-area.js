import { SwitchSet } from "./SwitchSet.js"

const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

//Zet dit later weer aan:
// const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const prefersReducedMotion = true

const favoriteDialogControl = makeFavoriteDialogControl()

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

    const labelAdd = card.querySelector("label > span:nth-of-type(1)")
    const labelRemove = card.querySelector("label > span:nth-of-type(2)")

    const labelSwitchSet = new SwitchSet([labelAdd, labelRemove], prefersReducedMotion)

    const button = card.querySelector("button")

    if (favouritePlants[plantId]) {
        labelSwitchSet.show(1)
        card.classList.add("favoriet")
    }

    button.addEventListener(
        "click",
        () => toggleFavouritePlant(plantId, card, labelSwitchSet))
}

function toggleFavouritePlant(plantId, card, labelSwitchSet) {
    if (card.classList.toggle("favoriet")) {
        //De plant wordt een favoriet.

        labelSwitchSet.show(1)

        storeFavouritePlant(plantId)
    }
    else {
        //De plant wordt niet meer een favoriet.

        labelSwitchSet.show(0)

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

    favoriteDialogControl.show(true, Object.values(favouritePlants).filter(i => !!i).length)
}

function unstoreFavouritePlant(plantId) {
    if (favouritePlants[plantId]) {
        favouritePlants[plantId] = undefined
        localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favouritePlants))
        favoriteDialogControl.show(false, Object.values(favouritePlants).filter(i => !!i).length)
    }
}

/*Maak een object met de methodes show en hide erin.

show(isAdded, count) laat de melding verschijnen. 
    isAdded is true als er een item wordt toegevoegd en anders false.
    count is het nieuwe aantal favoriete planten.

hide() laat de melding verdwijnen.
*/
function makeFavoriteDialogControl() {

    const statusGone = 0 //De melding is helemaal weg.
    const statusAppearing = 1 //De melding komt in beeld.
    const statusDone = 2 //De melding is helemaal verschenen.
    const statusDisappearing = 3 //De melding is aan het verdwijnen.

    const dialog = document.querySelector("dialog.favoriet-melding")
    const counter = dialog.querySelector(".favorieten-teller")
    const closeButton = dialog.querySelector("button")

    const hide = prefersReducedMotion ? hideWithoutAnimation : hideWithAnimation
    const show = prefersReducedMotion ? showWithoutAnimation : showWithAnimation

    const result = {
        status: statusGone,
        
        dialog,
        counter,

        hide,
        show
    }

    closeButton.addEventListener("click", () => result.hide())

    return result;

    

    function showWithoutAnimation(isAdded, count) {
        console.log("Toon dialoog zonder animatie.")
        this.dialog.classList.toggle("toegevoegd", isAdded)

        this.counter.textContent = "" + count

        this.dialog.show()
    }

    function showWithAnimation() {

    }

    function hideWithoutAnimation() {
        this.dialog.close()

    }

    function hideWithAnimation() {


    }



}