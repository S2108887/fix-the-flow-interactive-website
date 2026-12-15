import { SwitchSet } from "./SwitchSet.js"

const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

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
    const dialog = document.querySelector("dialog.favoriet-melding")
    const counter = dialog.querySelector(".favorieten-teller")
    const closeButton = dialog.querySelector("button")

    console.log("reduced motion " + prefersReducedMotion)
    const hide = prefersReducedMotion ? hideWithoutAnimation : hideWithAnimation
    const show = prefersReducedMotion ? showWithoutAnimation : showWithAnimation

    const result = {
        dialog,
        counter,

        hide,
        show
    }

    closeButton.addEventListener("click", () => result.hide())
    dialog.addEventListener("cancel", (event) => {
        event.preventDefault()
        result.hide()
    })

    if (!prefersReducedMotion) {
        dialog.addEventListener("animationend", (event) => {
            if(event.animationName === '--dialoogVerdwijnen') {
                result.dialog.classList.remove("dialoogVerdwijnen")
                result.dialog.close()
            }
        })

    }

    return result;

    function showWithoutAnimation(isAdded, count) {
        this.dialog.classList.toggle("toegevoegd", isAdded)

        this.counter.textContent = "" + count

        this.dialog.show()
    }

    function showWithAnimation(isAdded, count) {
        this.dialog.classList.toggle("toegevoegd", isAdded)
        this.counter.textContent = "" + count

        this.dialog.classList.remove("dialoogVerdwijnen")
        this.dialog.show()
    }

    function hideWithoutAnimation() {
        console.log("Hide without animation")
        this.dialog.close()
    }

    function hideWithAnimation() {
        this.dialog.classList.add("dialoogVerdwijnen")

    }



}