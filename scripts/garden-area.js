import { SwitchSet } from "./SwitchSet.js"

const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

class FavoriteDialog {
    #dialog
    #addedTekst
    #removedTekst
    #counter
    #closeButton
    #hart

    //Deze wil ik gebruiken wanneer ik animaties ga toevoegen aan het dialoogvenster, maar zover ben ik nog niet.
    //#messages = []

    constructor(dialogElement) {
        this.#dialog = dialogElement
        this.#addedTekst = dialogElement.querySelector("p > span:nth-of-type(1)")
        this.#removedTekst = dialogElement.querySelector("p > span:nth-of-type(2)")
        this.#counter = dialogElement.querySelector(".favorieten-teller")

        this.#closeButton = dialogElement.querySelector("button")

        this.#closeButton.addEventListener("click", () => this.hide())

        this.#hart = dialogElement.querySelector("svg")
    }

    show(isAdded, count) {
        if (isAdded) {
            this.#addedTekst.hidden = false
            this.#removedTekst.hidden = true
            this.#hart.classList.add("gevuld")
        }
        else {
            this.#addedTekst.hidden = true
            this.#removedTekst.hidden = false
            this.#hart.classList.remove("gevuld")
        }

        this.#counter.textContent = "" + count

        this.#dialog.show()
    }

    hide() {
        this.#dialog.close()
    }

    
    //Hier zijn aantekeningen over mijn latere aanpak, maar ik heb het nog niet helemaal uitgedacht.

    //Geen animatie:
    //Open-actie: wissel-bericht en toon indien niet open
    //Sluit-actie: gebruik close-methode.

    //Wel animatie:
    //Open-actie: niet open? wijzig inhoud en start fade-in. Anders plaats bericht en start fade-out.
    //sluit-actie: start fade-out
    //reageer op animationend van --fade-in: activeer direct een fade-out als er nog meer berichten zijn.
    //reageer op animationend van --fade-out: zijn er berichten wissel dan de tekst en activeer fade-in.

}

const favoriteDialog = new FavoriteDialog(document.querySelector(".favoriet-melding"))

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

    favoriteDialog.show(true, Object.values(favouritePlants).filter(i => !!i).length)
}

function unstoreFavouritePlant(plantId) {
    if (favouritePlants[plantId]) {
        favouritePlants[plantId] = undefined
        localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favouritePlants))
        favoriteDialog.show(false, Object.values(favouritePlants).filter(i => !!i).length)
    }
}