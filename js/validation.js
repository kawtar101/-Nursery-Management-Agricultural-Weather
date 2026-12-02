const nameRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
const scientificNameRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
const priceRegex = /^[0-9]+(\.[0-9]+)?$/;
const quantityRegex = /^[0-9]+$/;

export function validateplant(plant){
    const errors={}
    if(!plant.name.trim()){
       errors.name = "Plant name is required.";
    }
else if(!nameRegex.test(plant.name)){
          errors.name ="plant name can only contain letters and spaces and hyphen";
    }     


    if(!plant.scientificName.trim()){
      errors.scientificName = "Scientific name is required.";
    }
    else if (!scientificNameRegex.test(plant.scientificName)){
          errors.scientificName="scientific name can only contain letters and spaces and hyphens";
    }


    if (!plant.category) {
        errors.category = "Please select a category.";
    }

     if(!plant.exposition) {
        errors.exposition = "Please select an exposition.";
    }

     if (!plant.watering.trim()) {
        errors.watering = "Watering information is required.";
    }


 if (plant.price.trim() === "") {
        errors.price = "Price is required.";
           } 
    else if(!priceRegex.test(String(plant.price))){
      errors.price =  "price must be a valid positive number";
    }


      if (plant.quantity.trim() === "") {
        errors.quantity = "Quantity is required.";}
    else if(!quantityRegex.test(String(plant.quantity))){
       errors.quantity =  "quantity must be a whole number";
    }

    if (plant.image.trim() && !/^https?:\/\/\S+\.\S+$/i.test(plant.image)) {
        errors.image = "Please enter a valid image URL.";
    }
    


    return errors
    }