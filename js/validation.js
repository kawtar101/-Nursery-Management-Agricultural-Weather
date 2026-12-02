const nameRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
const scientificNameRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
const priceRegex = /^[0-9]+(\.[0-9]+)?$/;
const quantityRegex = /^[0-9]+$/;

export function validateplant(plant){
    if(!plant.name.trim()){
          return "plant name ";
    }
     if(!nameRegex.test(plant.name)){
          return "plant name can only contain letters and spaces and hyphen";
    }
    if(!plant.scientificName.trim()){
       return "scientificname "; 
    }
    if(!scientificNameRegex.test(plant.scientificName)){
          return "scientific name can only contain letters and spaces and hyphens";
    }
    if(!priceRegex.test(String(plant.price))){
        return "price must be a valid positive number";
    }
   
    if(!quantityRegex.test(String(plant.quantity))){
      return "quantity must be a whole number";
    }
    return true
    }