

export function menu() { 
    const content = document.querySelector("#content") 

    for (let i = 0  ; i < 6 ;  i++)  { 
        
        let div = document.createElement("div")
        div.classList.add("food")

        
        
        content.appendChild(div)



    }
    






}