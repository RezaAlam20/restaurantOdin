
const content = document.querySelector("#content")


export function aboutPage() {
    
    content.className = ""  
    content.classList.add("aboutPage")
    const aboutText = document.createElement("div")
    aboutText.classList.add("aboutText")
    const chefsNote = document.createElement("div")
    chefsNote.classList.add("chefsNote")
    const contactInfo = document.createElement("div")
    contactInfo.classList.add("contactInfo")
    const mainHeading = document.createElement("h1")
    mainHeading.classList.add("mainHeading")
    const para = document.createElement("p")
    
    para.textContent =  `
The Golden Fork is a small, modern-European restaurant born from a love of seasonal ingredients and quiet, deliberate cooking. We believe great meals are built from great relationships — with farmers, fishers, and producers — and we design each menu to highlight what’s freshest that week. Our kitchen blends classic techniques with contemporary touches: slow-braised meats, bright vegetable preparations, and seafood cooked just long enough to sing. The dining room is intentionally calm and unpretentious — warm lighting, handcrafted ceramics, and a focus on conversation. Whether you’re joining us for a relaxed weeknight dinner or a special celebration, our aim is the same: thoughtful food, sincere service, and small moments that linger long after the meal ends.`
    
    aboutText.appendChild(mainHeading)
    aboutText.appendChild(para)
    content.appendChild(aboutText)
    content.appendChild(chefsNote)
    content.appendChild(contactInfo)
    mainHeading.textContent = 'About The Golden Fork'
    const chefHeading = document.createElement("h1")
    chefsNote.appendChild(chefHeading)
    chefHeading.textContent =  "Chef’s Note"
    const chefPara  = document.createElement("p")
    chefPara.textContent = `
Chef Marco Rossi trained in small kitchens across Europe and returned home with a simple philosophy: respect the ingredient, do less, do it well. The menu changes regularly to reflect the seasons and the market — expect dishes that are honest, refined, and balanced.`   
    chefsNote.appendChild(chefPara)




}







