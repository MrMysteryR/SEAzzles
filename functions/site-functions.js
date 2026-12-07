document.addEventListener("DOMContentLoaded", function () {
    const imageNames = ["Philippines", "Thailand", "Singapore", "Malaysia", 
        "Vietnam", "Myanmar", "Laos", "Indonesia", "Cambodia", "Brunei"];
    const menuContainer = document.getElementById("menu-container");

    imageNames.forEach(name => {
        // Create a wrapper div
        let wrapper = document.createElement("div");
        wrapper.classList.add("image-wrapper");

        // Create the image element
        let img = document.createElement("img");
        img.src = `images/${name}/26.jpg`; // Adjust path if necessary
        img.alt = `Puzzle Image ${name}`;
        img.classList.add("puzzle-image");
        img.addEventListener("click", function() {
            window.location.href = `game.html?puzzle=${name}`;
        });

        // Create the name element
        let nameElement = document.createElement("div");
        nameElement.classList.add("image-name");
        nameElement.textContent = name;

        // Append the image and name to the wrapper
        wrapper.appendChild(img);
        wrapper.appendChild(nameElement);

        // Append the wrapper to the menu container
        menuContainer.appendChild(wrapper);
    });
});