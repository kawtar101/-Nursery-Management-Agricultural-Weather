import { fetchData } from "./api.js";
import { displayplants } from "./plants.js";
import { validateplant } from "./validation.js";
import { renderWeather } from "./ui.js";
import { combination,sortplants } from "./filters.js";
import { getWeather } from "./weather.js";
const today =await getWeather("Rabat")
const data = await fetchData();
renderWeather(today)
displayplants(data)
let  editingplantID = null


//for the dialog
const addplantbtn = document.querySelector("#add-plant-btn")
const plantdialog = document.querySelector("#plant-dialog")



//weather
const searchcity =document.querySelector("#city-input")
const btnsearch = document.querySelector("#search-btn")



//this is the form
const plantform = document.querySelector("#plant-form")


//

// these are the forms inputs
const plantname = document.querySelector("#plant-name")
const scientificname = document.querySelector("#scientific-name")
const category = document.querySelector("#plant-category");
const quantityInput = document.querySelector("#plant-quantity");
const plantprice = document.querySelector("#plant-price")
const watering = document.querySelector("#plant-watering");
const plantexposition = document.querySelector("#plant-exposition")
const image = document.querySelector("#plant-image");


///for the kpi
const totalplants = document.querySelector("#total-plants")
const totalquantity = document.querySelector("#total-quantity")
const totalvalue =document.querySelector("#total-value")

const sortvalue = document.querySelector("#sort-select")

//this is for the search
const searchInput = document.querySelector("#search-input");

//this is for filter
const categoryfilter = document.querySelector("#category-filter")

// we'll use this in event delegation
const container = document.querySelector("#plants-container")
container.addEventListener("click",(event) =>{
    //checks wether the clicked elem is a delete btn
  if(event.target.matches("[data-delete]")){
    const plantId = event.target.dataset.delete;
   const plantIndex = data.findIndex(plant => plant.id === plantId);


console.log(plantIndex); 
if (plantIndex !== -1) {
    data.splice(plantIndex, 1);}
    displayplants(data); //displqying the updated array
    updatekpi(data)
   console.log(data); 
    console.log(plantId)

  }

  
   //this is for the edit button 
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

        //if it contains the id we eill keep it but if there isn't we'll add a new one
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
    // we'll check whether the field has an error message if it does we put 
    //the message in its corresponding paragraph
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


// //the search
// searchInput.addEventListener("input",(event) =>{
//     console.log(event.target.value); //this is the name enterd( event.target.value)
//   const searchvalue = event.target.value.trim().toLowerCase()
//   const filteredPlants = data.filter(plant => {
//     return plant.name.toLowerCase().includes(searchvalue)
//       || plant.scientificName.toLowerCase().includes(searchvalue);

//   })
//   displayplants(filteredPlants);
// })


function updatekpi(data){
    const totalplantscount = data.length
 const totalquantityy = data.reduce((quantitytotal,current)=> quantitytotal + current.quantity,0 )
const totalstock = data.reduce((stocktotal,current) => stocktotal +(current.quantity*current.price),0)

            totalplants.textContent = totalplantscount
            totalquantity.textContent = totalquantityy
            totalvalue.textContent = totalstock


}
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
//     try{
//         const today =await getWeather(cityname)
//         renderWeather(today)
// }catch(error){
//   console.log("Ville No exist pleqse enter reqal name")
// }



console.log(data)

