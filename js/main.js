import { fetchData } from "./api.js";
import { displayplants } from "./plants.js";
import { validateplant } from "./validation.js";
const data = await fetchData();
displayplants(data)
//for the dialog
const addplantbtn = document.querySelector("#add-plant-btn")
const plantdialog = document.querySelector("#plant-dialog")

//this is the form
const plantform = document.querySelector("#plant-form")

// these are the forms inputs
const plantname = document.querySelector("#plant-name")
const scientificname = document.querySelector("#scientific-name")
const category = document.querySelector("#plant-category");
const quantityInput = document.querySelector("#plant-quantity");
const plantprice = document.querySelector("#plant-price")
const watering = document.querySelector("#plant-watering");
const plantexposition = document.querySelector("#plant-exposition")
const image = document.querySelector("#plant-image");

addplantbtn.addEventListener("click",() =>{
plantdialog.showModal();
})
const closedialog = document.querySelector("#close-dialog-btn")
closedialog.addEventListener("click",()=>{
    plantdialog.close();
})

plantform.addEventListener("submit",(event) =>{
    event.preventDefault()

    const newplant ={
id :`P_${Date.now().toString().slice(0,9)}`,
    name : plantname.value,
    scientificName: scientificname.value,
     category: category.value,
       quantity: Number(quantityInput.value),
      price: Number(plantprice.value),
         watering: watering.value,
         exposition :plantexposition.value,
        image:image.value
    };
    
    
    if (validateplant(newplant) != true){
        alert(validateplant(newplant))
        return
    } 
    data.push(newplant)
    displayplants(data)
    plantform.reset()
    plantdialog.close()

})

console.log(data)

