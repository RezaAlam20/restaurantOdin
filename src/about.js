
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
    chefPara.textContent = `Chef Marco Rossi trained in small kitchens across Italy and France before returning home with a philosophy rooted in patience, respect, and balance. Good food, he often says, isn’t about perfection—it’s about intention. Every dish begins long before it reaches the plate: in conversations with farmers, visits to the morning markets, and the quiet focus of preparation that turns simple ingredients into memorable experiences.

At The Golden Fork, Marco and his team work closely with local producers to source ingredients that speak for themselves—ripe tomatoes picked hours before service, fresh herbs grown in our rooftop garden, and seafood delivered directly from the coast. The menu shifts with the rhythm of the seasons, celebrating the delicate, fleeting flavors of each month rather than chasing trends.

Our kitchen values technique but never at the expense of warmth. Behind every course is a small act of care—hand-whisked sauces, house-baked breads, and desserts made to slow you down and make you smile. It’s food meant to be shared, savored, and remembered.`
    chefsNote.appendChild(chefPara)

    const nameDiv = document.createElement("div")
    const socialsDiv = document.createElement("div")
    const hoursDiv = document.createElement("div")
    const eventsDiv = document.createElement("div")
    contactInfo.appendChild(nameDiv)
    contactInfo.appendChild(socialsDiv)
    contactInfo.appendChild(hoursDiv)
    contactInfo.appendChild(eventsDiv)

    const nameh1 = document.createElement("h1")
    nameh1.textContent = "The Golden Fork"
    nameDiv.appendChild(nameh1)
    const namepara = document.createElement('p')
    namepara.textContent = "24A Willow Lane, Old Quarter, Cityville CV1 4RT"
    nameDiv.appendChild(namepara)

    const socialsH1 = document.createElement('h1')
    socialsH1.textContent = "Reach Out"
    socialsDiv.appendChild(socialsH1)
    const phone = document.createElement("p")
    phone.textContent = "phone: +44 (0)20 7946 0812"
    socialsDiv.appendChild(phone)
    const email = document.createElement("p")
    email.textContent = "Email: reservations@thegoldenfork.example"
    socialsDiv.appendChild(email)
    const insta = document.createElement("p")
    insta.textContent= "Instagram: @thegoldenfork_cv"
    socialsDiv.appendChild(insta)
    const twitter = document.createElement("p")
    twitter.textContent ="Twitter: @GoldenForkCV"
    socialsDiv.appendChild(twitter)


    const hoursH1 = document.createElement("h1")
    hoursH1.textContent = "Opening hours"
    hoursDiv.appendChild(hoursH1)
    const hourspara1 = document.createElement("p")
    hourspara1.textContent = "Mon–Thu: 17:30 – 22:00"
    hoursDiv.appendChild(hourspara1)
    const hourspara2 = document.createElement("p")
    hourspara2.textContent = "Fri–Sat: 17:30 – 23:00"
    hoursDiv.appendChild(hourspara2)

    const eventsH1 = document.createElement("h1")
    eventsH1.textContent = "Reservations & Private Events"
    eventsDiv.appendChild(eventsH1)
    const eventspara = document.createElement("p")
    eventspara.textContent = "For parties of 8 or more or private dining inquiries, please call or email in advance and ask for reservations — we’ll be happy to prepare a curated menu."
    eventsDiv.appendChild(eventspara)

    const footer = document.createElement("div")
    content.appendChild(footer)
    footer.classList.add("footer")
    footer.textContent = "made by RezaAlam20"






}







