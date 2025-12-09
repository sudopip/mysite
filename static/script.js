const apiUrl = "https://BrsApi.ir/Api/Market/Gold_Currency.php?key=BSc7JbsNPpkxDmviDAUZwVDU2XexGl3d";

    // Map currency codes to their index in the API response
    const currencyIndexMap = {
      "USD" : 1,
      "EUR": 2,
      "GBP": 4,
      "CNY": 9,
      "SEK": 17
    };

    let currencyData = null;
    let selectedCurrency = "USD"; // default

    // Fetch data once
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        currencyData = data["currency"];
        console.log(currencyData);

        // Show default currency price
        updatePrice(selectedCurrency);
      })
      .catch(error => {
        console.error("Error fetching currency data:", error);
      });

    // Function to update price
    function updatePrice(code) {
      if (!currencyData) return;
      const index = currencyIndexMap[code];
      const price = currencyData[index]["price"];
      document.getElementById("currencyPrice").textContent = price;

      // Also recalc total if user entered amount
      calculateTotal();
    }

    // Function to calculate total
    function calculateTotal() {
      if (!currencyData) return;
      const amount = Number(document.getElementById("amount").value);
      const index = currencyIndexMap[selectedCurrency];
      const price = currencyData[index]["price"];
      const total = amount * price;
      // total = total.toLocaleString()
      document.getElementById("totalPrice").textContent = total.toLocaleString();
    }

    // Listen for dropdown changes
    document.getElementById("currency").addEventListener("change", function() {
      selectedCurrency = this.value;
      updatePrice(selectedCurrency);
    });

    // Listen for amount input changes
    document.getElementById("amount").addEventListener("input", calculateTotal);