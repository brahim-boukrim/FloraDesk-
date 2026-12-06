const add = document.querySelector("#ajouter")
const dialog = document.querySelector("#dialog")
const close1 = document.querySelector("#close1")
const close2 = document.querySelector("#close2")
const show = document.querySelector("#show")
const nom = document.querySelector("#nom")
const scientifique = document.querySelector("#scientifique")
const categor = document.querySelector("#categor")
const exposition = document.querySelector("#exposition")
const quantite = document.querySelector("#quantite")
const prix = document.querySelector("#prix")
const lien = document.querySelector("#lien")
const submit = document.querySelector("#submit")
const ref = document.querySelector("#ref")
const txtRef = document.querySelector("#txtRef")
const stock = document.querySelector("#stock")
const revenue = document.querySelector("#revenue")
const moyen = document.querySelector("#moyen")
const crit = document.querySelector("#crit")
const txtCrit = document.querySelector("#txtCrit")
const errNom = document.querySelector("#errNom")
const errNomSci = document.querySelector("#errNomSci")
const errCat = document.querySelector("#errCat")
const errExp = document.querySelector("#errExp")
const errQua = document.querySelector("#errQua")
const errPri = document.querySelector("#errPri")
const errURL = document.querySelector("#errURL")
const defExp = document.querySelector("#defExp")
const defCat = document.querySelector("#defCat")
const alarm = document.querySelector("#suprimer")
const cancelSuprimer = document.querySelector("#cancelSuprimer")
const closeSuprimer = document.querySelector("#closeSuprimer")
const confirmSuprimer = document.querySelector("#confirmSuprimer")
const lookupW = document.querySelector("#lookupW")
const options = document.querySelector("#options")
const rain = document.querySelector("#rain")
const wind = document.querySelector("#wind")
const city = document.querySelector("#city")
const temp = document.querySelector("#temp")
const tip = document.querySelector("#tip")
const categorie = document.querySelector("#categorie")
const triValue = document.querySelector("#tri")
const rechercheValue = document.querySelector("#recherche")
const counter = document.querySelector("#counter")
const loading = document.querySelector("#loading")
const refresh = document.querySelector("#refresh")


const library = JSON.parse(localStorage.getItem("stock")) || []
const deleted = JSON.parse(localStorage.getItem("deleted")) || []
const modified = JSON.parse(localStorage.getItem("modified")) || []

let on = false
let currentMod = ""
let currentSup = ""
const lastpick = JSON.parse(localStorage.getItem("lastCity")) || ""
if (lastpick) {
    city.textContent = lastpick[2]
    async function initial() {
        const info = await meteo(lastpick[0], lastpick[1])
        temp.textContent = info.current.temperature_2m
        rain.textContent = info.current.rain
        wind.textContent = info.current.wind_speed_10m
        tip.textContent = getTip(info.current.temperature_2m, info.current.wind_speed_10m, info.current.rain)
    }
    initial()
}

cancelSuprimer.addEventListener("click", () => {
    alarm.close()
})
closeSuprimer.addEventListener("click", () => {
    alarm.close()
})
confirmSuprimer.addEventListener("click", () => {
    alarm.close()
})

add.addEventListener("click", () => {
    dialog.showModal()
    errNom.classList.add("invisible")
    errNomSci.classList.add("invisible")
    errCat.classList.add("invisible")
    errExp.classList.add("invisible")
    errQua.classList.add("invisible")
    errPri.classList.add("invisible")
    errURL.classList.add("invisible")
    on = false
    currentMod = ""
    submit.textContent = "Enregistrer la plante"
    nom.value = ""
    scientifique.value = ""
    defCat.selected = true
    defExp.selected = true
    exposition.value = ""
    quantite.value = ""
    prix.value = ""
    lien.value = ""
    errNom.classList.add("invisible")
    errNomSci.classList.add("invisible")
    errCat.classList.add("invisible")
    errExp.classList.add("invisible")
    errQua.classList.add("invisible")
    errPri.classList.add("invisible")
    errURL.classList.add("invisible")
})
close1.addEventListener("click", () => {
    dialog.close()
    currentMod = ""
    on = false
    submit.textContent = "Enregistrer la plante"
})
close2.addEventListener("click", () => {
    dialog.close()
    currentMod = ""
    on = false
    submit.textContent = "Enregistrer la plante"
})


async function loadData() {
    loading.showModal()
    try {
        const res = await fetch("plants.json")
        if (!res.ok) {
            throw new Error("error :${res.status}");
        }
        const data = await res.json()

        return data.plants
    }
    catch (err) {
        console.error("error:${err}")
        return []
    }
    finally {
        loading.close()
    }
}

function afichier(tab, original = []) {
    show.innerHTML = ""
    let count = 0
    for (let i = 0; i < tab.length; i++) {
        if (deleted.some(elm => elm == tab[i].id)) {
            continue
        }
        count++
        if (modified.map(elm => elm.id).includes(tab[i].id)) {
            tab[i] = modified[modified.findIndex(elm => elm.id == tab[i].id)]
        }
        const card = document.createElement("div")
        card.className = "bg-white rounded-2xl p-2"

        const top = document.createElement("div")
        top.className = "bg-white p-2 flex justify-start gap-4 rounded-2xl md:block"

        const img = document.createElement("img")
        img.className = "rounded-2xl h-20 w-20 md:w-full md:h-32"
        img.src = tab[i].image
        img.alt = tab[i].name

        const info = document.createElement("div")
        info.className = "mt-1"

        const badgeRow = document.createElement("div")
        badgeRow.className = "flex justify-start items-end pt-1 gap-1"

        const badge = document.createElement("p")
        badge.className = "px-1.5 h-fit rounded-xl text-[13px] md:py-0.5"
        if (tab[i].category == "Plante d'intérieur") {
            badge.classList.add("bg-[#E1EEE4]", "text-[#2F6A47]")
        }
        else if (tab[i].category == "Aromatique") {
            badge.classList.add("bg-[#EEF1D8]", "text-[#55610F]")
        }
        else if (tab[i].category == "Arbre fruitier") {
            badge.classList.add("bg-[#F8E4EA]", "text-[#8E2A4C]")
        }
        else if (tab[i].category == "Succulente") {
            badge.classList.add("bg-[#DDEEEF]", "text-[#2B6369]")
        }
        else {
            badge.classList.add("bg-[#EEEEEE]", "text-[#444444]")
        }
        badge.textContent = tab[i].category

        const title = document.createElement("h2")
        title.className = "text-xl font-medium md:text-2xl"
        title.textContent = tab[i].name

        const description = document.createElement("p")
        description.className = "text-[12px] text-gray-600 md:text-[15px]"
        description.textContent = tab[i].scientificName

        const details = document.createElement("div")
        details.className = "flex justify-start gap-6 p-2 md:block"

        const row1 = document.createElement("div")
        row1.className = "justify-between md:flex"
        const label1 = document.createElement("p")
        label1.className = "text-[12px] text-gray-600 md:text-[15px]"
        label1.textContent = "Exposition"
        const value1 = document.createElement("p")
        value1.textContent = tab[i].exposition

        const row2 = document.createElement("div")
        row2.className = "justify-between md:flex"
        const label2 = document.createElement("p")
        label2.className = "text-[12px] text-gray-600 md:text-[15px]"
        label2.textContent = "quantité"
        const value2 = document.createElement("p")
        value2.textContent = tab[i].quantity + " unites"
        if (tab[i].quantity <= 5) {
            const notice = document.createElement("p")
            notice.className = "px-1 h-fit rounded-xl bg-[#FBEBDD] text-[#9A4010] text-[12px] md:py-0.5"
            notice.textContent = "Stock critique"
            badgeRow.append(badge, notice)
            card.classList.add("border-2", "border-[#CC6B2C]")
        } else { badgeRow.append(badge) }
        const row3 = document.createElement("div")
        row3.className = "justify-between md:flex"
        const label3 = document.createElement("p")
        label3.className = "text-[12px] text-gray-600 md:text-[15px]"
        label3.textContent = "prix unitaire"
        const value3 = document.createElement("p")
        value3.textContent = tab[i].price + " dhs"

        const actions = document.createElement("div")
        actions.className = "flex justify-between p-2"

        const edit = document.createElement("button")
        edit.className = "border border-green-700 px-8 py-1.5 rounded-xl font-medium text-green-800"
        edit.textContent = "modifier"

        const del = document.createElement("button")
        del.className = "border border-red-600 px-8 py-1.5 rounded-xl font-medium text-red-800"
        del.textContent = "suprimer"

        info.append(badgeRow, title, description)
        top.append(img, info)

        row1.append(label1, value1)
        row2.append(label2, value2)
        row3.append(label3, value3)
        details.append(row1, row2, row3)

        actions.append(edit, del)

        card.append(top, details, actions)
        show.append(card)
        edit.addEventListener("click", (e) => {
            e.preventDefault()
            errNom.classList.add("invisible")
            errNomSci.classList.add("invisible")
            errCat.classList.add("invisible")
            errExp.classList.add("invisible")
            errQua.classList.add("invisible")
            errPri.classList.add("invisible")
            errURL.classList.add("invisible")
            currentMod = tab[i]
            on = true
            nom.value = tab[i].name
            scientifique.value = tab[i].scientificName
            categor.value = tab[i].category;
            exposition.value = tab[i].exposition
            quantite.value = tab[i].quantity
            prix.value = tab[i].price
            lien.value = tab[i].image
            dialog.showModal()
            submit.textContent = "Modifier"
        })
        del.addEventListener("click", () => {
            currentSup = tab[i]
            alarm.showModal()
            confirmSuprimer.addEventListener("click", () => {
                if (tab[i] != currentSup) {
                    return
                }
                currentSup = ""
                deleted.push(tab[i].id)
                localStorage.setItem("deleted", JSON.stringify(deleted))
                if (original.length) {
                    dashbord(original)
                    afichier(filtre(recherche(tri(tab))), original)
                }
            })
        })

    }
    counter.textContent = count
    if (count == 0) {
        const message = document.createElement("h2")
        message.textContent = "aucune résultat"
        message.className = "col-span-1 md:col-span-2 lg:col-span-3 text-center text-4xl"
        show.append(message)
    }
}

function regex() {
    errNom.classList.add("invisible")
    errNomSci.classList.add("invisible")
    errCat.classList.add("invisible")
    errExp.classList.add("invisible")
    errQua.classList.add("invisible")
    errPri.classList.add("invisible")
    errURL.classList.add("invisible")

    let valid = false

    if (!/^[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}(\s[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}){0,}$/.test(nom.value.trim())) {
        errNom.classList.remove("invisible")
        valid = true
    }
    if (!/^[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}(\s[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}){0,}$/.test(scientifique.value.trim())) {
        errNomSci.classList.remove("invisible")
        valid = true
    }
    if (categor.value == "") {
        errCat.classList.remove("invisible")
        valid = true
    }
    if (exposition.value.trim() == "") {
        errExp.classList.remove("invisible")
        valid = true
    }
    if (quantite.value < 0 || quantite.value.trim() == "" || quantite.value.includes(".")) {
        errQua.classList.remove("invisible")
        valid = true
    }

    if (prix.value <= 0) {
        errPri.classList.remove("invisible")
        valid = true

    }
    if (!/^https:\/\/[a-zA-Z0-9._~:\/?#&=%+-]+$/.test(lien.value.trim()) && lien.value.trim() != "" && lien.value.trim() != "assets//plant-default.png") {
        errURL.classList.remove("invisible")
        valid = true
    }

    if (valid) {
        return true
    }
    return false
}

function createId(tab) {
    return Date.now()
}

options.className = "bg-[#F0D9A8] w-["
function ajouter(plants) {

    if (regex()) {
        return
    }
    let obj = {}
    obj.id = "plt-" + createId(plants)
    obj.name = nom.value.split(" ").map(elm => elm.trim()).join(" ")
    obj.scientificName = scientifique.value.split(" ").map(elm => elm.trim()).join(" ")
    obj.category = categor.value
    obj.exposition = exposition.value
    obj.quantity = parseInt(quantite.value)
    obj.price = parseFloat(prix.value)
    obj.image = lien.value.trim()
    if (lien.value.trim() == "") {
        obj.image = "assets//plant-default.png"
    }
    library.unshift(obj)
    plants.unshift(obj)
    localStorage.setItem("stock", JSON.stringify(library))
    dashbord(plants)
    dialog.close()
}

function dashbord(plants) {
    const copy = [...plants].filter((elm) => !deleted.includes(elm.id))
    ref.textContent = copy.filter((elm) => elm.quantity > 0).length
    txtRef.textContent = ref.textContent

    stock.textContent = copy.reduce((tot, elm) => tot + elm.quantity, 0)

    revenue.textContent = copy.reduce((tot, elm) => tot + elm.price * elm.quantity, 0)
    moyen.textContent = parseInt(revenue.textContent / stock.textContent)

    crit.textContent = copy.filter((elm) => elm.quantity <= 5).length
    txtCrit.textContent = copy.filter((elm) => elm.quantity <= 5).map(elm => elm.name).join(",")
    
}

async function geocoding(mot) {
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${mot}&count=4&language=en&format=json`)
        const data = await res.json()
        if (!res.ok) {
            throw new Error(`error :${res.status}`);
        }
        return data
    } catch (err) {
        alert(err)

    }
}
async function meteo(lon, lat) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,rain&timezone=auto`)
        const data = await res.json()
        if (!res.ok) {
            throw new Error(`error :${res.status}`);
        }
        console.log(data);

        return data
    } catch (err) {
        alert(err)

    }
}
function getTip(temp, wind, rain) {
    if (rain >= 10) {
        return "Forte pluie : arrêtez l’arrosage extérieur et vérifiez le drainage des pots."
    }
    if (wind >= 50) {
        return "Vent fort : mettez les plantes fragiles à l’abri."
    }
    if (rain >= 2) {
        return "Risque de pluie : réduisez l’arrosage extérieur."
    }
    if (wind >= 30) {
        return "Vent soutenu : fixez les tuteurs et protégez les jeunes plants."
    }
    if (rain > 0) {
        return "Pluie légère : réduisez un peu l’arrosage extérieur."
    }
    if (temp < 5) {
        return "Risque de gel : protégez les plantes sensibles et rentrez les plantes d’intérieur."
    }
    if (temp < 15) {
        return "Temps frais : réduisez l’arrosage et évitez d’arroser en fin de journée."
    }
    if (temp < 25) {
        return "Temps doux : arrosage normal des cultures extérieures."
    }
    if (temp < 32) {
        return "Temps chaud : arrosez tôt le matin ou en soirée."
    }
    return "Forte chaleur : surveillez l’hydratation et ombrez les jeunes plants."
}

function filtre(tab) {
    if (categorie.value == "") {
        return tab
    }
    return tab.filter(elm => elm.category == categorie.value)
}
function tri(tab) {
    switch (triValue.value) {
        case "a": {
            const copy = [...tab]
            return copy.sort((a, b) => a.name.localeCompare((b.name)))
        }
        case "z": {
            const copy = [...tab]
            return copy.sort((a, b) => b.name.localeCompare((a.name)))
        }
        case ">": {
            const copy = [...tab]
            return copy.sort((a, b) => a.price - b.price)
        }
        case "dec": {
            const copy = [...tab]
            return copy.sort((a, b) => b.price - a.price)
        }
        case "quan>": {
            const copy = [...tab]
            return copy.sort((a, b) => a.quantity - b.quantity)
        }
        case "quanDec": {
            const copy = [...tab]
            return copy.sort((a, b) => b.quantity - a.quantity)
        }

        default: {
            return tab
        }
    }
}
function recherche(tab) {
    return tab.filter((elm) => {
        if (elm.name.toLowerCase().includes(rechercheValue.value.trim().toLowerCase()) || elm.scientificName.toLowerCase().includes(rechercheValue.value.trim().toLowerCase())) {
            return true
        }
    })
}


async function init() {
    const plants = [...library, ...await loadData()]
    afichier(plants, plants)
    submit.addEventListener("click", () => {
        if (!on) {
            ajouter(plants)
            afichier(filtre(recherche(tri(plants))), plants)
        }
        else {
            if (currentMod == "" || regex()) {
                return
            }
            on = false
            currentMod.name = nom.value
            currentMod.scientificName = scientifique.value
            currentMod.category = categor.value
            currentMod.exposition = exposition.value
            currentMod.quantity = Number(quantite.value)
            currentMod.price = Number(prix.value)
            currentMod.image = lien.value
            if (modified.map(elm => elm.id).includes(currentMod.id)) {
                modified[modified.findIndex(elm => elm.id == currentMod.id)] = currentMod
            }
            else {
                modified.push(currentMod)
            }
            localStorage.setItem("modified", JSON.stringify(modified))
            currentMod = ""
            submit.textContent = "Enregistrer la plante"
            dialog.close()
            dashbord(plants)
            afichier(filtre(recherche(tri(plants))), plants)
        }
    })
    dashbord(plants)
    refresh.addEventListener("click", () => {
        rechercheValue.value = "";
        categorie.value = "";
        triValue.value = "";

        afichier(filtre(recherche(tri(plants))), plants)
    })
    lookupW.addEventListener("input", async () => {
        const selected = Array.from(options.options).find(
            option => option.value === lookupW.value
        )

        if (selected) {
            city.textContent = selected.dataset.city
            const info = await meteo(selected.dataset.lon, selected.dataset.lat)
            temp.textContent = info.current.temperature_2m
            rain.textContent = info.current.rain
            wind.textContent = info.current.wind_speed_10m
            tip.textContent = getTip(info.current.temperature_2m, info.current.wind_speed_10m, info.current.rain)
            localStorage.setItem("lastCity", JSON.stringify([selected.dataset.lon, selected.dataset.lat, selected.dataset.city]))
            return
        }

        const mot = lookupW.value.split(",")[0].trim()
        if (mot.length < 2) {
            return
        }

        const tmp = (await geocoding(mot)).results
        options.innerHTML = ""
        tmp.forEach(element => {
            const option = document.createElement("option")
            option.value = element.name + " , " + element.country
            option.dataset.city = element.name
            option.dataset.country = element.country
            option.dataset.lon = element.longitude
            option.dataset.lat = element.latitude
            options.appendChild(option)
        })
    })
    nom.addEventListener("input", () => {
        errNom.classList.add("invisible")
        if (!/^[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}(\s[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}){0,}$/.test(nom.value.trim())) {
            errNom.classList.remove("invisible")
        }
    })
    scientifique.addEventListener("input", () => {
        errNomSci.classList.add("invisible")
        if (!/^[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}(\s[a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ]{2,}){0,}$/.test(scientifique.value.trim())) {
            errNomSci.classList.remove("invisible")
        }
    })
    categor.addEventListener("change", () => {
        errCat.classList.add("invisible")
        if (categor.value == "") {
            errCat.classList.remove("invisible")
        }
    })
    exposition.addEventListener("change", () => {
        errExp.classList.add("invisible")
        if (exposition.value.trim() == "") {
            errExp.classList.remove("invisible")
        }
    })
    quantite.addEventListener("input", () => {
        errQua.classList.add("invisible")
        if (quantite.value < 0 || quantite.value.trim() == "" || quantite.value.includes(".")) {
            errQua.classList.remove("invisible")
        }
    })
    prix.addEventListener("input", () => {
        errPri.classList.add("invisible")
        if (prix.value <= 0) {
            errPri.classList.remove("invisible")
        }
    })
    lien.addEventListener("input", () => {
        errURL.classList.add("invisible")
        if (!/^https:\/\/[a-zA-Z0-9._~:\/?#&=%+-]+$/.test(lien.value.trim()) && lien.value.trim() != "" && lien.value.trim() != "assets//plant-default.png") {
            errURL.classList.remove("invisible")
        }
    })

    rechercheValue.addEventListener("input", () => {
        afichier(filtre(recherche(tri(plants))), plants)
    })
    triValue.addEventListener("change", () => {
        afichier(filtre(recherche(tri(plants))), plants)
    })
    categorie.addEventListener("change", () => {
        afichier(filtre(recherche(tri(plants))), plants)
    })
}

init()