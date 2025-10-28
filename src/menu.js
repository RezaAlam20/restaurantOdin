import bgimage from "./images/image.jpg"
import pasta from  "./images/pasta.jpeg"
import duck from "./images/duck.jpg"
import beef from "./images/beef.jpeg"
import ribs from "./images/ribs.jpeg"
import scallops from "./images/scallops.jpg"
import lobster from "./images/lobster.jpeg"


let foods = [pasta , duck , beef , ribs , scallops , lobster]

export function menuPage() { 
    const content = document.querySelector("#content")

   const imageContainer = document.createElement("div")
    imageContainer.classList.add("imgContainer")
    content.appendChild(imageContainer)





    const img = document.createElement("img")
    img.src = bgimage 
    img.classList.add("bgimage")
    imageContainer.appendChild(img)


    const foodContainer = document.createElement("div")
    foodContainer.classList.add("foodContainer")
    content.appendChild(foodContainer)
    const footer = document.createElement("div")
    content.appendChild(footer)
    footer.classList.add("footer")
    footer.textContent = "made by RezaAlam20"





    for (let i = 0  ; i < 6 ;  i++)  { 
        
        let div = document.createElement("div")
        div.classList.add("food")
        let foodimg = document.createElement("img")
        div.append(foodimg)
        foodimg.src = foods[i]

        
        
        foodContainer.appendChild(div)



    }
    






}

