const apikey = "1528bb3e1090571bdc2cb957b4056858";

const navbar = document.getElementById("nav")
const display = document.getElementById("display")

const conatainer1 = document.getElementById("D1")
const conatainer2 = document.getElementById("D2")
const mode = document.getElementById("mode-btn")

const city = document.getElementById("city-name");
const searchbtn = document.getElementById("search-btn")
const sscreen = document.getElementById("search-screen")
const wscreen = document.getElementById("weather-screen")


const days = [
    document.getElementById("day1"),
    document.getElementById("day2"),
    document.getElementById("day3"),
    document.getElementById("day4"),
    document.getElementById("day5"),
];



conatainer1.classList.add("light")
conatainer2.classList.add("light")

mode.addEventListener("click", () => {
    if(conatainer1.classList.contains("light") && conatainer2.classList.contains("light")){
        conatainer1.classList.remove("light")
        conatainer2.classList.remove("light") ;
        conatainer1.classList.add("dark")
        conatainer2.classList.add("dark")
        conatainer2.style.color = "white"
        mode.textContent = "Light"
        if(conatainer1.classList.contains("dark")){
            navbar.style.backgroundColor = "#58525299"
            display.style.backgroundColor = "#58525299"}
            navbar.style.transition = "0.5s"
            display.style.transition = "0.5s"        
    }else{
        conatainer1.classList.remove("dark") 
        conatainer2.classList.remove("dark");
        conatainer1.classList.add("light") 
        conatainer2.classList.add("light")
        navbar.style.backgroundColor = "bisque"
        display.style.backgroundColor = "bisque"
        navbar.style.transition = "0.5s"
        display.style.transition = "0.5s"
        conatainer2.style.color = "black"
        mode.textContent = "Dark"

    }


})

city.addEventListener("keypress", function (e){
    if(e.key === "Enter"){
        searchbtn.click();
    }
});

searchbtn.addEventListener("click", () =>{
    sscreen.classList.remove("active");
    wscreen.classList.add("active");
})


searchbtn.addEventListener("click", async function () {
    try{

        if(!city.value){
            wscreen.innerHTML = `<p style="color:red;">Enter a valid city</p>`;
            return;
        }
        
        let res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city.value}&appid=${apikey}&units=metric`)
        if(!res.ok){
            throw new Error("Page not found")
        }
        const data = await res.json()
        const w = data.list[0]
        wscreen.innerHTML = `
        <h2>${data.city.name}</h2>
        <p>🌡 Temp: ${w.main.temp}°C</p>
        <p>🤗 Feels Like : ${w.main.feels_like}</p>
        <p>Description : ${w.weather[0].description}</p>
        <p>💧 Humidity: ${w.main.humidity}%</p>
        <p>💨 Wind: ${w.wind.speed} m/s</p>
        <br>
        <button  id="addfav" onclick="addFavorite('${data.city.name}')">
          ⭐ Add to Favorites
        </button>
        `;
        if(wscreen.classList.contains("active")){
            wscreen.style.display = "block"
        }

        const forecastList = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
        );

        forecastList.slice(0, 5).forEach((dayData, i) => {
            const date = new Date(dayData.dt_txt).toDateString();
            const temp = dayData.main.temp;
            const desc = dayData.weather[0].description;
            const icon = dayData.weather[0].icon;

            days[i].innerHTML = `
                <h3>${date}</h3>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" />
                <span>${temp}°C</span><br>
                <span>${desc}</span>
            `;
        });

    }catch(error){
        wscreen.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
    
})

function addFavorite(cityName) {
    if (!cityName) return;
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.includes(cityName)) {
        favs.push(cityName);
        localStorage.setItem("favorites", JSON.stringify(favs));
        alert(cityName + " added to favorites");
    } else {
        alert("Already in favorites");
    }
}

const favBtn = document.querySelector(".Fav");
const favList = document.getElementById("fav-list");

function renderFavorites() {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    favList.innerHTML = "";
    if (favs.length === 0) {
        favList.innerHTML = "<p style='padding:8px;'>No favorites</p>";
        return;
    }
    favs.forEach(cityName => {
        const item = document.createElement("div");
        item.classList.add("fav-item");
        const citySpan = document.createElement("span");
        citySpan.textContent = cityName;
        citySpan.onclick = () => {
            city.value = cityName;
            searchbtn.click();
            favList.style.display = "none";
        };
        const removeBtn = document.createElement("span");
        removeBtn.textContent = "✖";
        removeBtn.classList.add("remove-btn");
        removeBtn.onclick = (e) => {
            e.stopPropagation();
            let favs = JSON.parse(localStorage.getItem("favorites")) || [];
            favs = favs.filter(c => c !== cityName);
            localStorage.setItem("favorites", JSON.stringify(favs));
            renderFavorites(); 
        };
        item.appendChild(citySpan);
        item.appendChild(removeBtn);
        favList.appendChild(item);
    });
}

favBtn.addEventListener("click", () => {
    if (favList.style.display === "flex") {
        favList.style.display = "none";
    } else {
        renderFavorites();
        favList.style.display = "flex";
    }
});

document.addEventListener("click", (e) => {
    if (!favBtn.contains(e.target) && !favList.contains(e.target)) {
        favList.style.display = "none";
    }
});
