import { homepage } from "./home";
import "./style.css"
import { menuPage } from "./menu";
import { aboutPage } from "./about";

const content = document.querySelector("#content")

homepage()


let homebtn = document.querySelector("#home")
homebtn.addEventListener("click" , ()=>{ 
    clearContent()
    homepage()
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






