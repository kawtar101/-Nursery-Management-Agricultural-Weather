import { fetchData } from "./api.js";
import { displayplants, updatekpi } from "./plants.js";
import { validateplant } from "./validation.js";
import { renderWeather } from "./ui.js";
import { combination } from "./filters.js";
import { getWeather } from "./weather.js";
const today =await getWeather("Rabat")
const data = await fetchData();
renderWeather(today)
displayplants(data)
let  editingplantID = null


//dialog
const addplantbtn = document.querySelector("#add-plant-btn")
const plantdialog = document.querySelector("#plant-dialog")

//weather
const searchcity =document.querySelector("#city-input")
const btnsearch = document.querySelector("#search-btn")

//form
const plantform = document.querySelector("#plant-form")

// forms inputs
const plantname = document.querySelector("#plant-name")
const scientificname = document.querySelector("#scientific-name")
const category = document.querySelector("#plant-category");
const quantityInput = document.querySelector("#plant-quantity");
const plantprice = document.querySelector("#plant-price")
const watering = document.querySelector("#plant-watering");
const plantexposition = document.querySelector("#plant-exposition")
const image = document.querySelector("#plant-image");

const sortvalue = document.querySelector("#sort-select")
const searchInput = document.querySelector("#search-input");
const categoryfilter = document.querySelector("#category-filter")

// eveent delegation
const container = document.querySelector("#plants-container")
container.addEventListener("click",(event) =>{
    //delete btn
  if(event.target.matches("[data-delete]")){
    const plantId = event.target.dataset.delete;
   const plantIndex = data.findIndex(plant => plant.id === plantId);


console.log(plantIndex); 
if (plantIndex !== -1) {
    data.splice(plantIndex, 1);}
    displayplants(data); 
    updatekpi(data)
   console.log(data);  
    console.log(plantId)

}

  
   //edit button 
   if (event.target.matches("[data-edit]")){
    const plantId = event.target.dataset.edit
    const planttoedit = data.find(plant => plant.id === plantId)
    editingplantID = planttoedit.id
    console.log(planttoedit)

   //fill the form 
    plantname.value = planttoedit.name
    scientificname.value = planttoedit.scientificName
    category.value = planttoedit.category
    plantexposition.value = planttoedit.exposition
watering.value =planttoedit.watering
quantityInput.value = planttoedit.quantity
plantprice.value =planttoedit.price
image.value = planttoedit.image

plantdialog.showModal()

   }
})


const errorElements={
    name : document.querySelector("#plant-name-error"),
     scientificName: document.querySelector("#scientific-name-error"),
         category: document.querySelector("#plant-category-error"),
       exposition: document.querySelector("#plant-exposition-error"),
       watering: document.querySelector("#plant-watering-error"),
       quantity: document.querySelector("#plant-quantity-error"),
    price: document.querySelector("#plant-price-error"),
    image: document.querySelector("#plant-image-error")

}

addplantbtn.addEventListener("click",() =>{
  editingplantID = null;
  plantform.reset();
plantdialog.showModal();
})

const closedialog = document.querySelector("#close-dialog-btn")
closedialog.addEventListener("click",()=>{
    plantdialog.close();
    editingplantID = null;
})

plantform.addEventListener("submit",(event) =>{
    event.preventDefault()
// clearing the previous error messages
Object.values(errorElements).forEach(error =>{
    error.textContent=""
})

    const newplant ={

id : editingplantID || `P_${Date.now().toString().slice(0,9)}`,
    name : plantname.value,
    scientificName: scientificname.value,
     category: category.value,
       quantity: quantityInput.value,
      price: plantprice.value,
         watering: watering.value,
         exposition :plantexposition.value,
        image:image.value
    };

    const errors = validateplant(newplant)
   
   if(errors.name){
 errorElements.name.textContent = errors.name
   }
   if(errors.scientificName){
    errorElements.scientificName.textContent=errors.scientificName
   }
   if(errors.category){
    errorElements.category.textContent = errors.category
   }
   if (errors.exposition) {
    errorElements.exposition.textContent = errors.exposition;
}
   if(errors.watering){
    errorElements.watering.textContent=errors.watering
   }
   if(errors.quantity){
    errorElements.quantity.textContent=errors.quantity
   }
   if(errors.price){
    errorElements.price.textContent=errors.price
   }
   if(errors.image){
    errorElements.image.textContent=errors.image
   }


    if (Object.keys(errors).length>0){
        return
    } 
    // duplicated plants
const duplicate = data.some(item =>
     item.name.trim().toLowerCase() === newplant.name.trim().toLowerCase() &&
    item.id !== editingplantID)


if (duplicate){
    errorElements.name.textContent = "this plant already exists"
    return
}

    newplant.quantity = Number(newplant.quantity)
    newplant.price = Number(newplant.price)

    if(editingplantID !== null){
        const plantindex = data.findIndex(plant => plant.id ===editingplantID)
        data[plantindex]=newplant
        updatekpi(data)

    }
    else{
    data.push(newplant)}

    displayplants(data)
    plantform.reset()
    plantdialog.close()
    updatekpi()

})
updatekpi(data)





function updateplantes(){
    const searchvalue = searchInput.value.trim()
    const filtervalue = categoryfilter.value
  const sortvall = sortvalue.value
    const result = combination(data,searchvalue,filtervalue,sortvall)

    displayplants(result)
 }

searchInput.addEventListener("input",updateplantes)
categoryfilter.addEventListener("change",updateplantes)
sortvalue.addEventListener("change",updateplantes)



//searching for a city weather (event)

btnsearch.addEventListener("click",async(event) =>{
    const cityname =searchcity.value
    if(cityname.trim() === "")
    {
        return
    }

    
const today =await getWeather(cityname)

renderWeather(today)

})




console.log(data)

 countcategorie(data)











