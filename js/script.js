async function loadSection(id, file) {

  const response = await fetch(file);

  const data = await response.text();

  document.getElementById(id).innerHTML = data;
}

loadSection("navbar", "sections/navbar.html");

loadSection("hero", "sections/hero.html");

loadSection("about", "sections/about.html");

loadSection("vehicles", "sections/vehicles.html");

loadSection("services", "sections/services.html");

loadSection("finance", "sections/finance.html");

loadSection("testimonials", "sections/testimonials.html");

loadSection("gallery", "sections/gallery.html");

loadSection("contact", "sections/contact.html");

loadSection("footer", "sections/footer.html");

fetch("data/vehicles.json")
.then(res => res.json())
.then(data => {

  setTimeout(() => {

    const container =
    document.getElementById("vehicleContainer");

    data.forEach(vehicle => {

      container.innerHTML += `

      <div class="vehicle-card">

        <img src="${vehicle.image}">

        <div class="vehicle-content">

          <h3>${vehicle.name}</h3>

          <p>${vehicle.description}</p>

        </div>

      </div>

      `;

    });

  }, 500);

});