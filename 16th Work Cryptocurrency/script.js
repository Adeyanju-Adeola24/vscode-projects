var btc = document.getElementById("bitcoin");
var eth = document.getElementById("ethereum");
var doge = document.getElementById("dogecoin");

var settings = {
  "async": true,
  "crossDomain": true,
  "url": "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd",
  "method": "GET",
  "headers": {}
};

fetch(settings.url)
  .then(response => response.json())
  .then(data => {
    btc.innerHTML = data.bitcoin.usd;
    eth.innerHTML = data.ethereum.usd;
    doge.innerHTML = data.dogecoin.usd;
  })
  .catch(error => console.error('Error:', error));
