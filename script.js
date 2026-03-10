function loadImage() {
    const url = document.getElementById("imageUrl").value.trim();
    const img = document.getElementById("imagePreview");
    const loader = document.getElementById("loader");
    const error = document.getElementById("error");

    // Prevent empty input
    if (!url) {
        error.textContent = "Please enter an image URL.";
        error.classList.remove("hidden");
        return;
    }

    // Reset states
    img.classList.add("hidden");
    img.classList.remove("show");
    error.classList.add("hidden");
    loader.classList.remove("hidden");

    const newImage = new Image();
    newImage.src = url;

    // SUCCESS STATE
    newImage.onload = function() {
        loader.classList.add("hidden");
        img.src = url;
        img.classList.remove("hidden");

        setTimeout(() => img.classList.add("show"), 50);
    };

    // ERROR STATE
    newImage.onerror = function() {
        loader.classList.add("hidden");
        error.textContent = "⚠ Failed to load image. Please check the URL.";
        error.classList.remove("hidden");
    };
}

// Enable Enter key
document.getElementById("imageUrl")
    .addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            loadImage();
        }
    });