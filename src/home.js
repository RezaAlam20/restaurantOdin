import bgimage from "./images/image.jpg"


export function homepage(){ 


    const content = document.querySelector("#content")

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

    const storyDiv  = document.createElement("div")
    content.appendChild(storyDiv)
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



}


    





