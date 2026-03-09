// Carousel functionality
let currentSlide = 0;
let autoSlideInterval;

function moveSlide(step) {
  const slides = document.querySelectorAll('.carousel-slides .slide');
  const totalSlides = slides.length;
  const carousel = document.querySelector('.carousel-slides');

  // Update the current slide
  currentSlide = (currentSlide + step + totalSlides) % totalSlides;

  // Apply translation to show the current slide
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Automatic sliding
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    moveSlide(1); // Automatically move to the next slide
  }, 3000); // Adjust the interval (3000 ms = 3 seconds)
}

// Stop automatic sliding (optional, for manual navigation)
function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Start automatic sliding when the page loads
document.addEventListener('DOMContentLoaded', () => {
  startAutoSlide();

  // Optional: Pause auto-sliding on hover and resume on leave
  const carousel = document.querySelector('.carousel');
  carousel.addEventListener('mouseover', stopAutoSlide);
  carousel.addEventListener('mouseout', startAutoSlide);
});

// Load the CSV file and process it
let propertyData = [];

Papa.parse("tier1_cities_property_data_extended.csv", {
  download: true,
  header: true,
  skipEmptyLines: true,
  complete: function (results) {
    propertyData = results.data;
    console.log("CSV Loaded", propertyData);
  },
});

// Predict Property Price based on user input
document.getElementById("predictionForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get user input
  const size = parseFloat(document.getElementById("size").value);
  const numRooms = parseInt(document.getElementById("num_rooms").value, 10);
  const age = parseInt(document.getElementById("age").value, 10);
  const location = document.getElementById("location").value.toLowerCase();
  const propertyType = document.getElementById("property_type").value.toLowerCase();

  // Filter matching properties from the data
  const matchingProperties = propertyData.filter((property) => {
    return (
      property["Location"].toLowerCase() === location &&
      property["Property Type"].toLowerCase() === propertyType
    );
  });

  if (matchingProperties.length === 0) {
    document.getElementById("result").textContent =
      "No matching properties found for the given inputs.";
    return;
  }

  // Calculate average price per square foot for matching properties
  const avgPricePerSqFt =
    matchingProperties.reduce((sum, property) => sum + parseFloat(property["Price"]), 0) /
    matchingProperties.length;

  // Estimate the property price
  const estimatedPrice = avgPricePerSqFt * size;

  // Display the result
  document.getElementById("result").textContent = `Estimated Price: ₹${estimatedPrice.toLocaleString()}`;
});