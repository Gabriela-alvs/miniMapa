const ultima = document.getElementById("ultima");
const lat = document.getElementById("lat");
const lon = document.getElementById("long");


const localSalva = localStorage.getItem("localizacao");

if (localSalva) {
    ultima.innerHTML = "Sua última localização salva foi: " + localSalva;
}


if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(function(posicao){

        const latitude = posicao.coords.latitude.toFixed(6);
        const longitude = posicao.coords.longitude.toFixed(6);

        lat.textContent = latitude;
        lon.textContent = longitude;

        localStorage.setItem(
            "localizacao",
            `Latitude: ${latitude} | Longitude: ${longitude}`
        );

    }, function(){
        alert("Não foi possível obter a localização.");
    });

} else {
    alert("Seu navegador não suporta Geolocalização.");
}

// Drag and Drop
const papel = document.getElementById("papel");
const lixeira = document.getElementById("lixeira");

papel.addEventListener("dragstart", function(event){
    event.dataTransfer.setData("text", "papel");
});

lixeira.addEventListener("dragover", function(event){
    event.preventDefault();
});

lixeira.addEventListener("drop", function(event){
    event.preventDefault();

    localStorage.removeItem("localizacao");

    ultima.textContent = "Localização apagada!";
    lat.textContent = "  ";
    lon.textContent = "  ";

    alert("LocalStorage limpo!");

    papel.style.display = "none";
});