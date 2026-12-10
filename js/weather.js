
const API_KEY = "vcvf2fgmozsndkjsti6iz69leohxnw5y4ix5c8t1"
const BASE_URL = "https://www.meteosource.com/api/v1/free"

export async function getWeather(city) {
    const url = new URL(`${BASE_URL}/point`)
    url.searchParams.set("place_id", city)
    url.searchParams.set("sections", "current,hourly,daily")
    url.searchParams.set("language", "en")
    url.searchParams.set("timezone", "auto")
    url.searchParams.set("units", "metric")
    url.searchParams.set("key", API_KEY)
   try {
    const res = await fetch(url)
    if (!res.ok) {
        throw new Error(`Response Status: ${res.status}`)
    }
    const data = await res.json()
    data.location = city
    return data
}catch(error){
    console.log("Errors status > ", error)
}
}