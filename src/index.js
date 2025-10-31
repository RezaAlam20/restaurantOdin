import { homepage } from "./home";
import "./style.css"
import { menuPage } from "./menu";
import { aboutPage } from "./about";
import faviconUrl from "./images/favicon.png";


const content = document.querySelector("#content")

let menuCta = homepage()
    menuCta.addEventListener("click" , ()=> { 
    clearContent()
    menuPage()
})


let homebtn = document.querySelector("#home")
homebtn.addEventListener("click" , ()=>{ 
    clearContent()
    let menuCta = homepage()
    menuCta.addEventListener("click" , ()=> { 
    clearContent()
    menuPage()
})



})





let aboutbtn = document.querySelector("#about")
aboutbtn.addEventListener("click" , ()=>{ 
    clearContent()
    aboutPage()
})



let menubtn = document.querySelector("#menu")
menubtn.addEventListener("click" , ()=>{ 
    clearContent()
    menuPage()
})





function clearContent()  { 
    while(content.firstElementChild){ 
        content.firstElementChild.remove()

    }

    
}



const link = document.createElement("link");
link.rel = "icon";
link.type = "image/png";
link.href = faviconUrl;
document.head.appendChild(link);

