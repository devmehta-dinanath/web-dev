const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'age.html'));
});

function checkAge(req, res, next) {

    const dob = new Date(req.body.dob);
    const today = new Date();

    if (isNaN(dob.getTime()) || dob > today) {
        return res.status(400).send("Please enter a valid date of birth.");
    }

    let age = today.getFullYear() - dob.getFullYear();

    const month = today.getMonth() - dob.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    if (age < 18) {
        return res.status(403).send("Invalid User: Age must be 18 or above.");
    }

    next();
}

app.post('/check-age', checkAge, (req, res) => {
    res.redirect('/registration');
});

app.get('/registration', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.post('/register-submit', (req, res) => {
    res.send("Registration Successfully!");
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login-submit', (req, res) => {

    const email = req.body.email;
    const password = req.body.password;

    if (email === "devmehta@gmail.com" && password === "1234") {
        res.send("Login Successfully!");
    }
    else {
        res.status(401).send("Incorrect Email or Password!");
    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});