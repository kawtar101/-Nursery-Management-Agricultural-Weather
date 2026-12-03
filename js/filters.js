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
export function combination(data,searchval,filterval){
    let copy = [...data]
    copy = filterplants(copy,filterval)
    copy = searchplants(copy,searchval)
    return copy;
}
