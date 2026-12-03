/*Ik heb namen van variabelen en functies omgezet naar Engels. In het volgende
fdnd-project zal ik dit ook doen voor CSS-klassen. In mijn i-love-web-repository blijft
alles echter in het Nederlands. */

const form = document.querySelector(".instellingen-formulier")
const body = document.querySelector("body")

const SETTING_NAMES = ["kleurenschema", "contrast"]

obtainSettings()
prepareSettingsForm()

function obtainSettings() {
    for (const name of SETTING_NAMES) {
        const value = localStorage.getItem(name)
        if (value) {
            body.dataset[name] = value
        }
    }
}


function prepareSettingsForm() {
    if (!form) {
        return
    }

    for (const button of form.querySelectorAll("button")) {
        button.addEventListener("click", () => toggleSettings())
    }

    for (const radio of form.querySelectorAll('input[type="radio"]')) {
        let name = radio.name
        let value = radio.value
        let savedValue = localStorage.getItem(name)
        if (savedValue === value) {
            radio.checked = true
        }

        radio.addEventListener("input", doRadioInputAction)
    }


}

function doRadioInputAction(event) {
    const button = event.target
    if (!button.checked) {
        return
    }

    const name = button.name
    const value = button.value

    body.dataset[name] = value
    localStorage.setItem(name, value)
}

function toggleSettings() {
    for (const child of form.children) {
        child.toggleAttribute("hidden")
    }
}