require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "API Integration Project Running"
    });
});

app.get("/users", async (req, res) => {
    try {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        const users = response.data.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            city: user.address.city
        }));

        res.status(200).json({
            message: "Users fetched successfully",
            data: users
        });

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch users"
        });
    }
});

app.get("/user/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const response = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        const user = {
            id: response.data.id,
            name: response.data.name,
            email: response.data.email,
            phone: response.data.phone
        };

        res.status(200).json({
            message: "User fetched successfully",
            data: user
        });

    } catch (err) {
        res.status(404).json({
            message: "User not found"
        });
    }
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});