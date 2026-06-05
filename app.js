import { Input } from "postcss"
import readline from "readline/promises"
import dotenv from "dotenv"
dotenv.config();
const API_key=process.env.API_KEY;
// const API_key='0673ee73c7445898f20e9f4c364209e3'
const BASE_URL='http://api.openweathermap.org/data/2.5/weather'
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const getWeather=async(city)=>{
    const url=`${BASE_URL}?q=${city}&appid=${API_key}&units=metric`;
    try{
        const response=await fetch(url);
        if(!response.ok){
            throw new Error('city not found please check the city name..')
        }
        const weatherData=await response.json();
        console.log(weatherData)
        console.log("\nWeather--Information: ")
        console.log(`city: ${weatherData.name}`)
        console.log(`Temperature: ${weatherData.main.temp}°C`)
        console.log(`Description: ${weatherData.weather[0].description}`)
        console.log(` Humidity: ${weatherData.main.humidity}%`)
        console.log(`Wind Speed: ${weatherData.wind.speed} m/s\n`)
    }catch(error){
        console.log(error);
    }
}
const city= await rl.question("Enter your city to know the weather conditon..")
await getWeather(city);
rl.close();