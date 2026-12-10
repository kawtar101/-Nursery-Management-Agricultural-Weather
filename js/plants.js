export function displayplants(plants){
const container = document.querySelector("#plants-container")
container.innerHTML =""
plants.forEach(plant => {
const card = document.createElement("article")

card.innerHTML = `
        <div class="relative h-48 bg-[#F0F4EC]">
            <img  class="h-full w-full object-cover" src="${plant.image}" alt="${plant.name}" >

            ${plant.quantity <= 5 ? '<span class="absolute right-3 top-3 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">Critical Stock</span>': ''}
        </div>
        <div class="space-y-3 p-5">
            <div>
                <h3 class="text-lg font-bold text-[#263B2D]"> ${plant.name}</h3>
                <p class="text-sm italic text-gray-500">   ${plant.scientificName}</p>
            </div>
            <div class="flex flex-wrap gap-2">
                <span class="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">${plant.category}
                </span>
                <span class="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">  ${plant.exposition}  </span>
            </div>
            <div class="grid grid-cols-2 gap-3 border-t border-[#E5EAE2] pt-3">
                <div>
                    <p class="text-xs text-gray-500">Quantity</p><p class="font-semibold text-[#263B2D]"> ${plant.quantity} units  </p>
                </div>
                <div>
                    <p class="text-xs text-gray-500">Unit price</p>
                    <p class="font-semibold text-[#263B2D]"> ${plant.price} DH </p>
                </div>
            </div>
            <div class="flex gap-2 pt-2">
                <button type="button" data-edit="${plant.id}"
                    class="flex-1 rounded-lg bg-[#EAF0E6] px-3 py-2 text-sm font-semibold text-[#263B2D] hover:bg-[#DCE7D5]"> Edit
                </button>
                <button type="button" data-delete="${plant.id}" class="flex-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"> Delete
                </button>
                
            </div>
        </div> `;
    card.className = "group overflow-hidden rounded-2xl border border-[#E5EAE2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md";
    
    container.appendChild(card)
});
}
export function updatekpi(data){
const totalplants = document.querySelector("#total-plants")
const totalquantity = document.querySelector("#total-quantity")
const totalvalue =document.querySelector("#total-value")
    const totalplantscount = data.length
 const totalquantityy = data.reduce((quantitytotal,current)=> quantitytotal + current.quantity,0 )
const totalstock = data.reduce((stocktotal,current) => stocktotal +(current.quantity*current.price),0)
            totalplants.textContent =totalplantscount
            totalquantity.textContent = totalquantityy
            totalvalue.textContent = totalstock


}