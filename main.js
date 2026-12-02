const add=document.querySelector("#ajouter")
const dialog=document.querySelector("#dialog")
const close1=document.querySelector("#close1")
const close2=document.querySelector("#close2")
const show=document.querySelector("#show")
const nom=document.querySelector("#nom")
const scientifique=document.querySelector("#scientifique")
const categor=document.querySelector("#categor")
const exposition=document.querySelector("#exposition")
const quantite=document.querySelector("#quantite")
const prix=document.querySelector("#prix")
const lien=document.querySelector("#lien")
const submit=document.querySelector("#submit")
const ref=document.querySelector("#ref")
const txtRef=document.querySelector("#txtRef")
const stock=document.querySelector("#stock")
const revenue=document.querySelector("#revenue")
const moyen=document.querySelector("#moyen")
const crit=document.querySelector("#crit")
const txtCrit=document.querySelector("#txtCrit")
const errNom=document.querySelector("#errNom")
const errNomSci=document.querySelector("#errNomSci")
const errCat=document.querySelector("#errCat")
const errExp=document.querySelector("#errExp")
const errQua=document.querySelector("#errQua")
const errPri=document.querySelector("#errPri")
const errURL=document.querySelector("#errURL")
const defExp=document.querySelector("#defExp")
const defCat=document.querySelector("#defCat")
const alarm=document.querySelector("#suprimer")
const cancelSuprimer=document.querySelector("#cancelSuprimer")
const closeSuprimer=document.querySelector("#closeSuprimer")
const confirmSuprimer=document.querySelector("#confirmSuprimer")








cancelSuprimer.addEventListener("click",()=>{
    alarm.close()
})
closeSuprimer.addEventListener("click",()=>{
    alarm.close()
})
confirmSuprimer.addEventListener("click",()=>{
    alarm.close()
})

add.addEventListener("click",()=>{
    dialog.showModal()
    nom.value=""
    scientifique.value=""
    defCat.selected=true
    defExp.selected=true
    exposition.value=""
    quantite.value=""
    prix.value=""
    lien.value=""
    errNom.classList.add("invisible")
    errNomSci.classList.add("invisible")
    errCat.classList.add("invisible")
    errExp.classList.add("invisible")
    errQua.classList.add("invisible")
    errPri.classList.add("invisible")
    errURL.classList.add("invisible")
})
close1.addEventListener("click",()=>{
    dialog.close()
    submit.addEventListener("click",ajouter)

})
close2.addEventListener("click",()=>{
    dialog.close()
    submit.addEventListener("click",ajouter)

})


async function loadData() {
    try{
        const res=await fetch("plants.json")
        if(!res.ok){
            throw new Error("error :${res.status}");
        }
        const data=await res.json()
        return data
    }
    catch(err){
        console.error("error:${err}")
        return []
    }
}

function afichier(tab){
    show.innerHTML=""
    
    for(let i=0;i<tab.length;i++){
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
        badgeRow.className = "flex justify-start items-end pt-1 gap-3"

        const badge = document.createElement("p")
        badge.className = "px-2.5 h-fit rounded-xl text-[13px] md:py-0.5"
        if ( tab[i].category == "Plante d'intérieur") {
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
        if(tab[i].quantity<=5){
            const notice = document.createElement("p")
            notice.className = "px-2.5 h-fit rounded-xl bg-[#FBEBDD] text-[#9A4010] text-[13px] md:py-0.5"
            notice.textContent="Stock critique"
            badgeRow.append(badge,notice)
            card.classList.add("border-2","border-[#CC6B2C]")
        }else{badgeRow.append(badge)}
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
        edit.addEventListener("click",(e)=>{
            e.preventDefault()
            nom.value = tab[i].name;
            scientifique.value = tab[i].scientificName;
            categor.value = tab[i].category;
            exposition.value = tab[i].exposition;
            quantite.value = tab[i].quantity;
            prix.value = tab[i].price;
            lien.value=tab[i].image
            dialog.showModal()
            submit.textContent="Modifier"
            submit.removeEventListener("click",ajouter)
            submit.addEventListener("click",()=>{
                if (regex()) {
                    return
                }
                tab[i].name = nom.value;
                tab[i].scientificName = scientifique.value;
                tab[i].category = categor.value;
                tab[i].exposition = exposition.value;
                tab[i].quantity = Number(quantite.value);
                tab[i].price = Number(prix.value);
                tab[i].image = lien.value;
                afichier(tab)
                submit.addEventListener("click",ajouter)
                submit.textContent="Enregistrer la plante"

            })
        })
        del.addEventListener("click",()=>{
            alarm.showModal()
            confirmSuprimer.addEventListener("click",()=>{
                card.hidden=true
            })
        })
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

    let valid=false

    if(!/^[a-zA-Z]{2,}(\s[a-zA-Z]{2,}){0,}$/.test(nom.value.trim())){
        errNom.classList.remove("invisible")
        valid=true
    }
    if( !/^[a-zA-Z]{2,}(\s[a-zA-Z]{2,}){0,}$/.test(scientifique.value.trim())){
        errNomSci.classList.remove("invisible")
        valid=true
    }
    if(categor.value=="" ){
        errCat.classList.remove("invisible")
        valid=true
    }
    if(exposition.value.trim()=="" ){
        errExp.classList.remove("invisible")
        valid=true
    }   
    if(quantite.value<0||quantite.value.trim()==""){
        errQua.classList.remove("invisible")
        valid=true
    }
    
    if(prix.value<=0){
        errPri.classList.remove("invisible")
        valid=true
         
    }
    if( !/^https:\/\/[a-zA-Z0-9._~:\/?#&=%+-]+$/.test(lien.value.trim())&&lien.value.trim()!=""){
        errURL.classList.remove("invisible")
        valid=true
    }
    
    if(valid){
        return true
    }
    return false
}

function ajouter() {

    if(regex()){
        return
    }

    const card = document.createElement("div")
    card.className = "bg-white rounded-2xl p-2 card"

    const top = document.createElement("div")
    top.className = "bg-white p-2 flex justify-start gap-4 rounded-2xl md:block"

    const img = document.createElement("img")
    img.className = "rounded-2xl h-20 w-20 md:w-full md:h-32"
    img.src = lien.value
    img.alt = nom.value

    const info = document.createElement("div")
    info.className = "mt-1"

    const badgeRow = document.createElement("div")
    badgeRow.className = "flex justify-start items-end pt-1 gap-3"

    const badge = document.createElement("p")
    badge.className = "px-2.5 h-fit bg-amber-900 rounded-xl text-[13px] md:py-0.5"
    badge.textContent = categorie.value

    const title = document.createElement("h2")
    title.className = "text-xl font-medium md:text-2xl"
    title.textContent = nom.value

    const description = document.createElement("p")
    description.className = "text-[12px] text-gray-600 md:text-[15px]"
    description.textContent = scientifique.value

    const details = document.createElement("div")
    details.className = "flex justify-start gap-6 p-2 md:block"

    const row1 = document.createElement("div")
    row1.className = "justify-between md:flex"
    const label1 = document.createElement("p")
    label1.className = "text-[12px] text-gray-600 md:text-[15px]"
    label1.textContent = "Exposition"
    const value1 = document.createElement("p")
    value1.textContent = exposition.value

    const row2 = document.createElement("div")
    row2.className = "justify-between md:flex"
    const label2 = document.createElement("p")
    label2.className = "text-[12px] text-gray-600 md:text-[15px]"
    label2.textContent = "quantité"
    const value2 = document.createElement("p")
    value2.textContent = quantite.value + " unites"

    const row3 = document.createElement("div")
    row3.className = "justify-between md:flex"
    const label3 = document.createElement("p")
    label3.className = "text-[12px] text-gray-600 md:text-[15px]"
    label3.textContent = "prix unitaire"
    const value3 = document.createElement("p")
    value3.textContent = prix.value + " dhs"

    const actions = document.createElement("div")
    actions.className = "flex justify-between p-2"

    const edit = document.createElement("button")
    edit.className = "border border-green-700 px-8 py-1.5 rounded-xl font-medium text-green-800"
    edit.textContent = "modifier"

    const del = document.createElement("button")
    del.className = "border border-red-600 px-8 py-1.5 rounded-xl font-medium text-red-800"
    del.textContent = "suprimer"

    badgeRow.append(badge)
    info.append(badgeRow, title, description)
    top.append(img, info)

    row1.append(label1, value1)
    row2.append(label2, value2)
    row3.append(label3, value3)
    details.append(row1, row2, row3)

    actions.append(edit, del)

    card.append(top, details, actions)
    show.prepend(card)

    dashbord(plants)
    dialog.close()
}

function dashbord(plants) {
    ref.textContent = plants.filter((elm)=>elm.quantity>0).length
    txtRef.textContent=ref.textContent

    stock.textContent=plants.reduce((tot,elm)=>tot+elm.quantity,0)
    
    revenue.textContent=plants.reduce((tot,elm)=>tot+elm.price*elm.quantity,0)
    moyen.textContent=parseInt(revenue.textContent/stock.textContent)

    crit.textContent=plants.filter((elm)=>elm.quantity<=5).length
    txtCrit.textContent=plants.filter((elm)=>elm.quantity<=5).map(elm=>elm.name).join(",")
}

async function init() {
    const plants=(await loadData()).plants    
    afichier(plants)
    submit.addEventListener("click",ajouter)
    dashbord(plants)
    
    

}

init()