const url="./data/plants.json"
export async function fetchData(){
    try{
    const response = await fetch(url)
    if (!response.ok){
        throw new Error(`HTTP error : ${response.status}`)
    }
    const data= await response.json();
    return data.plants
}catch(error){
   console.log("Errors status > ", error)
}
}
