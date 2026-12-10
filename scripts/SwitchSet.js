//Een object met een show(index)-methode. Het aanroepen van deze methode
//toont het element met de betreffende index en verbergt de andere elementen.
//De constructor-parameter elements is een array met daarin de elementen waartussen gewisseld moet worden.
export class SwitchSet {
    #items
    #swap
    #index

    constructor(elements, prefersReducedMotion) {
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

function makeAnimationEndHandler(animationName, secondHandler) {
    //Als de animatie-naam gelijk is aan animationName, voer dan secondHandler uit.
    return function (event) {
        if (event.animationName === animationName) {
            secondHandler(event)
        }
    }
}