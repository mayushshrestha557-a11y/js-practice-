let hotel = {
  name: "Mayush Hotel",
  location: "Narayangarh, Nepal",
  price: 5000,
  available: true
};

document.getElementById("hotelName").textContent = hotel.name;

document.getElementById("hotelLocation").textContent = hotel.location;

document.getElementById("hotelPrice").textContent = "Rs. " + hotel.price;

document.getElementById("roomStatus").textContent =
  hotel.available ? "Rooms Available" : "No Rooms Available";
