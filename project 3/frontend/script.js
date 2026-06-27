// Frontend JavaScript
const API = "http://localhost:5000/api/bookings";

const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingsList");

// CREATE (POST)
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: form[0].value,
        email: form[1].value,
        phone: form[2].value,
        date: form[3].value,
        time: form[4].value,
        guests: form[5].value
    };

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    form.reset();
    loadBookings();
});

// READ (GET)
async function loadBookings() {
    const res = await fetch(API);
    const data = await res.json();

    list.innerHTML = "";

    data.forEach(b => {
        list.innerHTML += `
        <div class="booking-card">
            <h4>${b.name}</h4>
            <p>${b.email}</p>
            <p>${b.phone}</p>
            <p>${b.date} | ${b.time}</p>
            <p>Guests: ${b.guests}</p>
        </div>
        `;
    });
}

loadBookings();