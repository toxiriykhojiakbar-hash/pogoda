const card = document.getElementById("obhavo");
const weatherForm = document.getElementById("form");
const weatherInput = document.getElementById("city")

const apiKey = "b0799d6245bd06b7a28735c89871eb37"

weatherForm.addEventListener("submit" , (evt) => {
    evt.preventDefault();

    const cityNameValue = weatherInput.value.trim();


    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityNameValue}&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
        console.log(data);


        const celcium = Math.round(data.main.temp - 273.15)
        card.innerHTML = `

        <div class="w-[445px] h-[595px] bg-blue-700 mx-auto rounded-[15px] mt-[25px]">
        <div class="pt-[22px]"><div class="w-[400px] h-[550px] bg-blue-600 mx-auto rounded-[15px] ">

        
        <div><p class="text-center text-white text-[21px] pt-[27px]">Weather: ${data.weather[0].main}</p></div>
        <div><h1 class="text-center text-white text-[25px] font-bold">City name: ${data.name}</h1></div>
        <div><p class="text-center text-white text-[21px]">Temperature: ${celcium} ⁰C</p></div>
        
        <div class="flex justify-center mt-[70px]"><div class="w-[40px] h-[40px] rounded-[50%] bg-orange-500"></div></div>

        <div class="flex gap-[25px] justify-center mt-[30px]">
        <div><p class="text-white text-[25px] pt-[27px]">Visibility: ${data.visibility}</p></div>
        <div><p class="text-white text-[25px] pt-[27px]">Wind: ${data.wind.speed} m/s</p></div>
        </div>

        <div class="flex gap-[25px] justify-center mt-[25px]">
        <div><p class="text-white text-[25px] pt-[27px]>Pressure: ${data.main.pressure}</p></div>
        <div><p class="text-white text-[25px] pt-[27px]>Humidity: ${data.main.humidity}</p></div>
        </div>

        </div>
        </div>
        </div>
    
`
        
    })
    
})