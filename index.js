// weather app
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityinput")
const card = document.querySelector(".card");
const apiKey = "e41d77eb1f690c33161d0b446331d110";

weatherForm.addEventListener("submit", async event => { 
      event.preventDefault()

      const city = cityInput.value;
      if(city){
            try {
                  const weatherdata = await getweatherdata(city);
                  displayweatherinfo(weatherdata);

            }
      catch(error){
            console.error(error);
            displayerorr(error);
      }
      

      }
      else{
            displayerorr("please entre a city")
      }
});
async function getweatherdata(city){

      const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
      const response = await fetch(apiUrl);
      console.log(response);
      if (!response.ok){
            throw new Error("couldnt fetch data")
      }
      return await response.json();
}      

function displayweatherinfo(data){
      const {name: city,
             main: {temp, humidity},
            weather: [{description, id}]} = data
      card.textContent ="";      
      card.style.display = "flex";
      const citydisplay = document.createElement("h1");
      const tempdisplay = document.createElement("p");
      const humiditydisplay = document.createElement("p");
      const descdisplay = document.createElement("p");
      const weatherdisplay = document.createElement("p");
      
      citydisplay.textContent = city;
      tempdisplay.textContent = `${((temp - 273.15) * (9/5) + 32).toFixed(1)}°F`;
      humiditydisplay.textContent = `Humidity: ${humidity}%`;
      descdisplay.textContent = description;
      weatherdisplay.textContent = getweatheremoji(id)

      citydisplay.classList.add("citydisplay");
      tempdisplay.classList.add("tempdisplay");
      humiditydisplay.classList.add("humiditydisplay")
      descdisplay.classList.add("descdisplay")
      weatherdisplay.classList.add("weatherimg")

      card.appendChild(citydisplay);
      card.appendChild(tempdisplay);
      card.appendChild(humiditydisplay);
      card.appendChild(descdisplay);
      card.appendChild(weatherdisplay);


}
function getweatheremoji(weatherId){

      switch(true){

           case (weatherId >= 200 && weatherId < 300):
                return "⛈";

           case (weatherId >= 300 && weatherId < 400):

                return "🌧";

           case (weatherId >= 500 && weatherId < 600):

                return "🌧 ";

           case (weatherId >= 600 && weatherId < 700):

               return "❄";

           case (weatherId >= 700 && weatherId < 800):

               return "💨";

           case (weatherId === 800):

               return "☀";

           case (weatherId >= 801 && weatherId < 810):

               return "🌁";

           default:
              return "?";}
}
function displayerorr(message){
      const errorDisplay = document.createElement("p");
      errorDisplay.textContent = message;
      errorDisplay.classList.add("errordis");

      card.textContent = "";
      card.style.display = "flex";
      card.appendChild(errorDisplay)

}