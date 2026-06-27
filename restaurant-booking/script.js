const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Table Booked Successfully!");

form.reset();

});