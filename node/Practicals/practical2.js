const express = require("express");
const app = express();

const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);
    next();
});

let users = [];

const response = (message, data = null) => {
    return {
        message,
        time: new Date().toLocaleString(),
        data
    };
};

app.get("/", (req, res) => {
    res.json(response("Server Running"));
});

app.get("/users", (req, res) => {
    res.json(response("Users fetched successfully", users));
});

app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const user = users[id];

    if (!user) {
        return res.status(404).json(response("User not found"));
    }

    res.json(response("User found", user));
});

app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json(response("Name and email are required"));
    }

    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.status(400).json(response("Email already exists"));
    }

    const newUser = {
        id: users.length,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(response("User added successfully", newUser));
});

app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (!users[id]) {
        return res.status(404).json(response("User not found"));
    }

    users.splice(id, 1);

    res.json(response("User deleted successfully"));
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json(response("All fields required"));
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json(response("Login Success"));
    } else {
        return res.status(401).json(response("Invalid Credentials"));
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});