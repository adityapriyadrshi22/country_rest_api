document.getElementById("submitBtn").addEventListener("click", function() {
    let cName = document.getElementById("country").value.trim().toLowerCase();
    
    if (!cName) {
        alert("Please enter a country name");
        return;
    }

    // Try different API endpoints
    fetch(`https://restcountries.com/v3.1/name/${cName}?fullText=true`)
    .then((response) => {
        if (!response.ok) {
            throw new Error('Country not found');
        }
        return response.json();
    })
    .then((data) => {
        console.log("API Response:", data); // Check what the API returns
        
        if (!data || data.status === 404) {
            throw new Error('Country not found');
        }
        
        const country = data[0];
        displayCountryData(country, cName);
    })
    .catch((error) => {
        console.error('Error:', error);
        // Try alternative endpoint
        tryAlternativeEndpoint(cName);
    });
});

function tryAlternativeEndpoint(countryName) {
    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
    .then(response => response.json())
    .then(data => {
        if (data.status === 404) {
            alert('Country not found. Please check the spelling.');
            return;
        }
        const country = data[0];
        displayCountryData(country, countryName);
    })
    .catch(error => {
        console.error('Error with alternative endpoint:', error);
        alert('Error fetching country data. Please try again.');
    });
}

function displayCountryData(country, originalName) {
    // Clear previous data
    document.getElementById("flag").src = country.flags.png;
    document.getElementById("countryName").textContent = originalName;
    
    // Handle borders
    if (country.borders && country.borders.length > 0) {
        document.getElementById("borders").textContent = "Borders: " + country.borders.join(", ");
    } else {
        document.getElementById("borders").textContent = "Borders: No land borders";
    }
    
    // Handle capital
    document.getElementById("capitals").textContent = "Capital: " + 
        (country.capital ? country.capital[0] : "No capital");
        
    document.getElementById("continents").textContent = "Continent: " + country.continents[0];
}