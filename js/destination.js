

fetch("data.json")
.then(response => response.json())
.then(data => {
    const destinations = data.destinations;

    function changeDestinations(destinations){
        document.getElementById("destinations-img").src = destinations.images.png
        document.getElementById("destinations-name").textContent = destinations.name
        document.getElementById("destinations-description").textContent = destinations.description
        document.getElementById("destinations-distance").textContent = destinations.distance
        document.getElementById("destinations-travel").textContent = destinations.travel
    }

    const list = document.querySelectorAll(".destination-picker");

    list.forEach((li, index) => {
      li.addEventListener("click", () => {
        changeDestinations(destinations[index]);

        list.forEach(item => item.classList.remove("active"));        
        li.classList.add("active");

      });
    });
  });