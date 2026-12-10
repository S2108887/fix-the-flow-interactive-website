const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

//Een object met een show(index)-methode. Het aanroepen van deze methode
//toont het element met de betreffende index en verbergt de andere elementen.
//De constructor-parameter elements is een array met daarin de elementen waartussen gewisseld moet worden.
//Ik vind het redelijk stom dat ik deze class-declaratie zo hoog in het bestand moet plaatsen.
class SwitchSet {
    #items
    #swap
    #index

    constructor(elements) {
        this.#items = elements
        this.#index = 0

        if (prefersReducedMotion) {
            SwitchSet.#setupEndAnimationHandlers(elements)
            this.#swap = this.#swapElementsWithoutAnimation
        }
        else {
            this.#swap = this.#swapElementsWithAnimation
        }
    }

    show(index) {
        const currentIndex = this.#index
        if (index === currentIndex) {
            return
        }

        this.#index = index

        const current = this.#items[currentIndex]
        const next = this.#items[index]
        this.#swap(current, next)
    }

    #swapElementsWithoutAnimation(current, next) {
        current.toggleAttribute("hidden", true)
        next.toggleAttribute("hidden", false)
    }

    #swapElementsWithAnimation(current, next) {
        current.classList.remove("verschijn")
        current.classList.add("verdwijn")

        next.classList.add("verschijn")
        next.classList.remove("verdwijn")
        next.toggleAttribute("hidden", false)
    }

    static #setupEndAnimationHandlers(elements) {
        for (const element of elements) {
            element.addEventListener(
                "animationend",
                makeAnimationEndHandler("--fade-out", () => element.toggleAttribute("hidden", true)))
        }

    }
}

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

    const labelSwitchSet = new SwitchSet([labelAdd, labelRemove])

    const button = card.querySelector("button")

    if (favouritePlants[plantId]) {
        labelSwitchSet.show(1)
        card.classList.add("favoriet")
    }

    button.addEventListener(
        "click",
        () => toggleFavouritePlant(plantId, card, labelSwitchSet))
}

function makeAnimationEndHandler(animationName, secondHandler) {
    //Als de animatie-naam gelijk is aan animationName, voer dan secondHandler uit.
    return function (event) {
        if (event.animationName === animationName) {
            secondHandler(event)
        }
    }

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
}

function unstoreFavouritePlant(plantId) {
    if (favouritePlants[plantId]) {
        favouritePlants[plantId] = undefined
        localStorage.setItem(STORAGE_FAVOURITE_PLANTS, JSON.stringify(favouritePlants))
    }
}