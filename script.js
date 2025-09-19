 const searchBox = document.querySelector(".search input");
      const searchBtn = document.querySelector(".search button");
      const weatherIcon = document.querySelector(".weather img");
      const error = document.querySelector(".error");
      const loading = document.querySelector(".loading");
      const weatherDiv = document.querySelector(".weather");

      weatherDiv.style.display = 'none';

      const ApiKey = "6d189f0e8a2b37fd1ec17f38848e59af";
      const ApiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

      function updateWeatherIcon(condition) {
        const iconMap = {
          'Clear': 'https://cdn-icons-png.flaticon.com/512/6974/6974833.png',
          'Rain': 'https://cdn-icons-png.flaticon.com/512/3351/3351979.png',
          'Snow': 'https://cdn-icons-png.flaticon.com/512/6428/6428251.png',
          'Clouds': 'https://cdn-icons-png.flaticon.com/512/414/414927.png',
          'Drizzle': 'https://cdn-icons-png.flaticon.com/512/3076/3076129.png',
          'Thunderstorm': 'https://cdn-icons-png.flaticon.com/512/1959/1959338.png',
          'Mist': 'https://cdn-icons-png.flaticon.com/512/1197/1197102.png',
          'Smoke': 'https://cdn-icons-png.flaticon.com/512/1197/1197102.png',
          'Haze': 'https://cdn-icons-png.flaticon.com/512/1197/1197102.png',
          'Fog': 'https://cdn-icons-png.flaticon.com/512/1197/1197102.png'
        };
        
        weatherIcon.src = iconMap[condition] || 'https://cdn-icons-png.flaticon.com/512/1779/1779940.png';
      }

      async function checkWeather(city) {
        loading.style.display = 'block';
        weatherDiv.style.display = 'none';
        error.style.display = 'none';
        
        try {
          const response = await fetch(ApiUrl + city + `&appid=${ApiKey}`);
          
          if (!response.ok) {
            throw new Error('City not found');
          }
          
          const data = await response.json();
          
          document.querySelector(".city").textContent = data.name;
          document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°c";
          document.querySelector(".humidity").textContent = data.main.humidity + "%";
          document.querySelector(".wind").textContent = data.wind.speed + " km/h";
          
          updateWeatherIcon(data.weather[0].main);
          
          weatherDiv.style.display = 'flex';
          loading.style.display = 'none';
          
        } catch (error) {
          loading.style.display = 'none';
          weatherDiv.style.display = 'none';
          document.querySelector(".error").style.display = 'block';
          console.error("Error fetching weather data:", error);
        }
      }

      searchBtn.addEventListener("click", () => {
        if (searchBox.value.trim() !== "") {
          checkWeather(searchBox.value);
        }
      });

      searchBox.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && searchBox.value.trim() !== "") {
          checkWeather(searchBox.value);
        }
      });

      window.addEventListener('load', () => {
        checkWeather('New York');
      });