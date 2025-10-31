import bgimage from "./images/image.jpg"
import chef from "./images/chef.jpg"

import beef from "./images/beef.jpeg"
import ribs from "./images/ribs.jpeg"
import scallops from "./images/scallops.jpg"
import lobster from "./images/lobster.jpeg"

let foods = [beef , ribs ,scallops , lobster ]


const content = document.querySelector("#content")



export function homepage(){ 
    content.className = ""
    content.classList.add("homepage")
    hero()
    const menutCta  = storys()
    return menutCta 
}

function hero(){  

    const imageContainer = document.createElement("div")
    imageContainer.classList.add("imgContainer")
    content.appendChild(imageContainer)

    const textdiv = document.createElement("div")
    imageContainer.appendChild(textdiv)
    textdiv.classList.add("textdiv")
    textdiv.textContent = `The Golden Fork
Modern European Dining`



    const img = document.createElement("img")
    img.src = bgimage 
    img.classList.add("bgimage")
    imageContainer.appendChild(img)




}


function storys()  { 
    const mainContainer  = document.createElement("div")
    mainContainer.classList.add("mainContainer")


    const preMenu = document.createElement("div")
    mainContainer.append(preMenu)
    preMenu.classList.add("preMenu")
    for(let i = 0 ; i < 4 ; i++) { 
        let dish = document.createElement("div")
        let dishFood = document.createElement("img")
        dish.classList.add(`dish${i}`)
        dish.appendChild(dishFood)
        dishFood.src = foods[i]
        dish.classList.add("dish")
        let someTxt = document.createElement("div")
        dish.appendChild(someTxt)
        preMenu.appendChild(dish)
        

    }


    const menuCta = document.createElement("button")
    preMenu.appendChild(menuCta)
    menuCta.textContent = "click for full menu"
    menuCta.classList.add("menuButton");







    const chefStr = document.createElement("div")
    mainContainer.append(chefStr)
    chefStr.classList.add("chef")
    const chefimg  = document.createElement("img")
    chefStr.appendChild(chefimg) 
    chefimg.src = chef
    const chefTxt = document.createElement("p")
    chefStr.appendChild(chefTxt)
    chefTxt.textContent = `“Cooking is a conversation — between the farmer, the flame, and the guest at the table.”
Every dish begins long before service starts. From early mornings at the market to the final drizzle of sauce, Chef Marco treats each plate as a small story worth remembering.`


    content.append(mainContainer)
    const storyDiv  = document.createElement("div")
    mainContainer.append(storyDiv)

    storyDiv.classList.add("storyDiv")

    const h1 = document.createElement("h1")
    storyDiv.appendChild(h1)
    h1.textContent =  "Our Story"
    h1.classList.add("h1")

    const h2 = document.createElement("h2")
    storyDiv.appendChild(h2)
    h2.textContent = "A Quiet Corner of the City"
    h2.classList.add("h2")


    const lead = document.createElement("p")
    storyDiv.appendChild(lead)
    lead.textContent = "You don’t stumble upon The Golden Fork — you’re sent by someone who can’t stop talking about it."
    
    const pbody = document.createElement("p")
    storyDiv.appendChild(pbody)
    pbody.classList.add("pbody")
    pbody.textContent = `From the scent of herbs and butter to the candlelight that dances off mismatched chairs, everything feels perfectly deliberate. Each week the menu changes with whatever’s freshest from the local farms, but our slow-braised lamb never leaves.

Chef Marco spends more time with the farmers than the guests, yet his food speaks for him — dishes that linger in your memory long after dessert.`
    
    const quoteTxt = document.createElement("p")
    storyDiv.appendChild(quoteTxt)
    quoteTxt.textContent =  "“The kind of place that makes you forget time.”"
    quoteTxt.classList.add("quoteTxt")


    const footer = document.createElement("div")
    content.appendChild(footer)
    footer.classList.add("footer")
    footer.textContent = "made by RezaAlam20"




    return menuCta

}




    





