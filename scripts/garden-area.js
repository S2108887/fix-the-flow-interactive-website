const STORAGE_FAVOURITE_PLANTS = "favorietePlanten"
const favouritePlants = loadFavouritePlants()

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
console.log(`reduce motion: ${prefersReducedMotion}`)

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

    const labelSwitchSet = makeSwitchSet([labelAdd, labelRemove])

    const button = card.querySelector("button")

    if (favouritePlants[plantId]) {
        labelSwitchSet.show(1)
        card.classList.add("favoriet")
    }

    button.addEventListener(
        "click",
        () => toggleFavouritePlant(plantId, card, labelSwitchSet))
}

//Maak een object met een show(index)-methode. Het aanroepen van deze methode
//toont het element met de betreffende index en verbergt de andere elementen.
//De parameter elements is een array met daarin de elementen waartussen gewisseld moet worden.
function makeSwitchSet(elements) {

    const showFunction = setupSwitchSetShowFunction(elements)

    return {
        index: 0,
        show: showFunction,
        items: elements
    }

}

function setupSwitchSetShowFunction(elements) {
    if (prefersReducedMotion) {
        return showElementWithoutAnimation
    }

    for (const element of elements) {
        element.addEventListener(
            "animationend",
            makeAnimationEndHandler("--fade-out", () => element.toggleAttribute("hidden", true)))
    }

    return showElementWithAnimation
}

function makeAnimationEndHandler(animationName, secondHandler) {
    //Als de animatie-naam gelijk is aan animationName, voer dan secondHandler uit.
    return function (event) {
        if (event.animationName === animationName) {
            secondHandler(event)
        }
    }

}

function showElementWithAnimation(index) {
    const currentIndex = this.index
    if (index === currentIndex) {
        return
    }

    const current = this.items[currentIndex]
    current.classList.remove("verschijn")
    current.classList.add("verdwijn")

    const next = this.items[index]
    
    next.classList.add("verschijn")
    next.classList.remove("verdwijn")
    next.toggleAttribute("hidden", false)

    this.index = index

}

function showElementWithoutAnimation(index) {
    const currentIndex = this.index
    if (index === currentIndex) {
        return
    }

    const current = this.items[currentIndex]
    current.toggleAttribute("hidden", true)

    const next = this.items[index]
    next.toggleAttribute("hidden", false)
    this.index = index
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