import bgimage from "./images/image.jpg"
import pasta from  "./images/pasta.jpeg"
import duck from "./images/duck.jpg"
import beef from "./images/beef.jpeg"
import ribs from "./images/ribs.jpeg"
import scallops from "./images/scallops.jpg"
import lobster from "./images/lobster.jpeg"


let foods = [pasta , duck , beef , ribs , scallops , lobster]
let foodNames = [
  "Wild Mushroom Fettuccine in Truffle Cream",
  "Duck à l’Orange with Roasted Citrus Glaze",
  "Classic Beef Wellington with Red Wine Jus",
  "Herb-Crusted Lamb Rack with Garlic Reduction",
  "Seared Sea Scallops on Cauliflower Purée",
  "Baked Lobster Thermidor with Gruyère Crust"
];
let prices = [28, 42, 55, 49, 39, 62];
const content = document.querySelector("#content")

export function menuPage() { 
    content.className = ""
    content.classList.add("menupage")
    


    const foodContainer = document.createElement("div")
    foodContainer.classList.add("foodContainer")
    content.appendChild(foodContainer)






    for (let i = 0  ; i < 6 ;  i++)  { 
        
        let div = document.createElement("div")
        div.classList.add("food")
        let foodimg = document.createElement("img")
        div.append(foodimg)
        foodimg.src = foods[i]
        let priceTag = document.createElement("div")
        div.appendChild(priceTag)
        priceTag.classList.add("priceTag")
        priceTag.textContent = `${foodNames[i]} - ${prices[i]}$`

        
        
        foodContainer.appendChild(div)



    }
    const footer = document.createElement("div")
    content.appendChild(footer)
    footer.classList.add("footer")
    footer.textContent = "made by RezaAlam20"








}

