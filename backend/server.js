const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let patients = [];

// LOGIN API
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    if(
        email === "admin@gmail.com" &&
        password === "123456"
    ){
res.json({
            success: true,
            message: "Login Successful"
        });
    }

    else{

        res.json({
            success: false,
            message: "Invalid Credentials"
        });
    }
});

// ADD PATIENT
app.post("/add-patient", (req, res) => {

    const patient = req.body;

    patients.push(patient);
    res.json({
        success: true,
        message: "Patient Added"
    });
});

// GET PATIENTS
app.get("/patients", (req, res) => {

    res.json(patients);
});

// DELETE PATIENT
app.delete("/delete-patient/:index", (req, res) => {

    const index = req.params.index;

    patients.splice(index, 1);

    res.json({
        success: true,
        message: "Patient Deleted"
    });
});
app.listen(5000, () => {

    console.log("Server Running On Port 5000");
});