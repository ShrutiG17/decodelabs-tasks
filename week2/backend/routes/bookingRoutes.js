const express = require("express");
const fs = require("fs");

const router = express.Router();

const FILE = "bookings.json";

// GET API

router.get("/", (req, res) => {

    const data = JSON.parse(fs.readFileSync(FILE));

    res.json(data);

});

// POST API

router.post("/", (req, res) => {

    const {name,email,phone,date,time,guests} = req.body;

    if(!name || !email || !phone || !date || !time || !guests){

        return res.status(400).json({
            message:"All fields are required."
        });

    }

    const bookings = JSON.parse(fs.readFileSync(FILE));

    const newBooking={
        id:Date.now(),
        name,
        email,
        phone,
        date,
        time,
        guests
    };

    bookings.push(newBooking);

    fs.writeFileSync(FILE,JSON.stringify(bookings,null,2));

    res.status(201).json({
        message:"Booking Successful",
        booking:newBooking
    });

});

module.exports = router;