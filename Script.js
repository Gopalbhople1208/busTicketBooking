const buses = [
  { id: 1, name: "Morning Express", time: "6:00 AM", price: 800 },
  { id: 2, name: "TCE Ultra", time: "11:00 AM", price: 950 },
  { id: 3, name: "Night Rider", time: "9:00 PM", price: 1200 }
];

let selectedBus = null;
let selectedSeats = [];

function searchBus() {
  const busList = document.getElementById("busList");
  busList.innerHTML = "";

  buses.forEach(bus => {
    const div = document.createElement("div");
    div.className = "bus-card";

    div.innerHTML = `
      <h3>${bus.name}</h3>
      <p>Time: ${bus.time}</p>
      <p>Fare: ₹${bus.price}</p>
      <button onclick="openSeats(${bus.id})">Select Seats</button>
    `;

    busList.appendChild(div);
  });
}

function openSeats(busId) {
  selectedBus = buses.find(b => b.id === busId);
  selectedSeats = [];
  document.getElementById("total").innerText = "0";

  const seatsDiv = document.getElementById("seats");
  seatsDiv.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const seat = document.createElement("div");
    seat.className = "seat";
    seat.innerText = i;

    seat.onclick = () => toggleSeat(seat, i);
    seatsDiv.appendChild(seat);
  }

  document.getElementById("seatModal").style.display = "flex";
}

function toggleSeat(seat, number) {
  if (selectedSeats.includes(number)) {
    selectedSeats = selectedSeats.filter(s => s !== number);
    seat.classList.remove("selected");
  } else {
    selectedSeats.push(number);
    seat.classList.add("selected");
  }

  document.getElementById("total").innerText =
    selectedSeats.length * selectedBus.price;
}

function confirmBooking() {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat");
    return;
  }

  alert(
    `Booking Confirmed!\nBus: ${selectedBus.name}\nSeats: ${selectedSeats.join(", ")}`
  );
  closeModal();
}

function closeModal() {
  document.getElementById("seatModal").style.display = "none";
}
