const form = document.getElementById("bookingForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const booking = {

        name: form[0].value,
        email: form[1].value,
        phone: form[2].value,
        date: form[3].value,
        time: form[4].value,
        guests: form[5].value

    };

    const response = await fetch("http://localhost:5000/api/bookings",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(booking)

    });

    const data = await response.json();

    alert(data.message);

    form.reset();

});