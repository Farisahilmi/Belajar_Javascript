import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log("request masuk ke server!");
    next();
});

function ceknama (req, res, next) {
    if (!req.query.name) {
        return res.status(400).send("name query required!")
    }
    next();
}

function usernamecheck (req, res, next) {
    if (!req.body.username) {
        return res.status(403).send("username required!");
    }
    next();
}

function admincheck (req, res, next) {
    if (req.query.block === "true") {
        return res.status(403).send("access denied");
    }
    next();
}


app.get("/", (req, res) => {
    res.send("ini halaman utama");
});

app.get("/home", (req, res) => {
    res.send("Welcome API");
});

app.get("/user/:id", (req, res) => {
    res.send(`User Id: ${req.params.id}`);
});

app.get("/search", ceknama, (req, res) => {
    res.send(`searching user: ${req.query.name}`);
});

app.post("/login", usernamecheck, (req, res) => {
    res.send(`login success: ${req.body.username}`)
});

app.get("/admin", admincheck, (req, res) => {
    res.send(`welcome admin`);
});

app.listen(port, () => {
    console.log(`server running in http://localhost:${port}`);
});