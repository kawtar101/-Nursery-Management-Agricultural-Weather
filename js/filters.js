export function searchplants(data,searchvalue)
{
    if(searchvalue === ""){
      return data;
    }

    const searchresult = data.filter((plant) =>{
        return plant.name.toLowerCase().includes(searchvalue.toLowerCase()) ||
        plant.scientificName.toLowerCase().includes(searchvalue.toLowerCase())

    })
    return searchresult
}

export function filterplants(data,filtervalue){

    if(filtervalue==="all")
    {
        return data
    }
    const filterresult = data.filter((plant) => {
        return plant.category.toLowerCase() === filtervalue.toLowerCase() 
    })
    return filterresult
}
export function sortplants(data,sortvalue){
   const copy = [...data]
   if(sortvalue === "")
   {
     return copy
   }
   if(sortvalue === "name-asc")
   {
    return copy.sort((a,b) =>{
        if(a.name < b.name) return -1
        else return 1
    })
   }
   if(sortvalue === "name-desc")
   {
     return copy.sort((a,b) =>{
        if(a.name > b.name) return -1
        else return 1
    })
   }
   if(sortvalue ==="price-asc")
   {
return copy.sort((a,b) => a.price - b.price)
   }
   if(sortvalue === "price-desc")
   {
 return copy.sort((a,b) => b.price - a.price)
   }
   if(sortvalue === "quantity-asc")
   {
     return copy.sort ((a,b)=>a.quantity - b.quantity)
   }
   if(sortvalue ==="quantity-desc")
   {
     return copy.sort ((a,b)=>b.quantity - a.quantity)
   }

   
}


export function combination(data,searchval,filterval,sortval){
    let copy = [...data]
    copy = filterplants(copy,filterval)
    copy = searchplants(copy,searchval)
    copy= sortplants(copy, sortval)
    return copy;
}
