
//goto google and open openweathermap and sign in this page and create one apikey it will activate after 4hours so wait for it
const apiKey = "4a9a24d72d42637fbd083c5ec3764cde";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input"); // it wil get data inside serach box
const searchBtn = document.querySelector(".search button"); // it wil get data inside serach button
const weatherIcon = document.querySelector(".weather-icon"); // it wil get data inside weather images


async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`); // it will fetch data from Open Weather map and update it to the responce
   

    if(response.status == 404){
        document.querySelector(".error").style.display = "block"; // if city name is incorrect it will display "Invailid city name"
        document.querySelector(".weather").style.display = "none"; // we hide here default weather status 
    }
    else{ // if we found city name correct then we display below data as per code
        var data = await response.json(); // we store response ins data varialble
      
        // below we update data which recieved from response.json file inside our weather app
        document.querySelector(".city").innerHTML = data.name;  
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) +"°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";  
        
        // below we update weather-icon images as per weather condition which recieved from data
        if(data.weather[0].main == "Clouds"){
            weatherIcon.src = "images/images/clouds.png"
        }
        else if(data.weather[0].main == "Clear"){
            weatherIcon.src = "images/images/clear.png"
        }
        else if(data.weather[0].main == "Drizzle"){
            weatherIcon.src = "images/images/drizzle.png"
        }
        else if(data.weather[0].main == "Mist"){
            weatherIcon.src = "images/images/mist.png"
        }
        else if(data.weather[0].main == "Rain"){
            weatherIcon.src = "images/images/rain.png"
        }
        else if(data.weather[0].main == "Snow"){
            weatherIcon.src = "images/images/snow.png"
        }
    
        // here we finally show our app data as per our weather app by display block and setting error block none
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    }


}
// here we added event listener for serach button to send city name inside checkWeather function as parameter
searchBtn.addEventListener('click', ()=>{
    checkWeather(searchBox.value);
})

