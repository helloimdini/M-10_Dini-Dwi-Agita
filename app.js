import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const hostname = "127.0.0.1";
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

const validateProductData = (req, res, next) => {
    const { qty_stock, price } = req.body;
    
    if (isNaN(qty_stock) || !Number.isInteger(qty_stock) || qty_stock < 0) {
        return res.status(400).send({
            message: "Validasi Gagal: qty_stock wajib bernilai bilangan bulat >= 0."
        });
    }

    if (isNaN(price) || !Number.isInteger(price) || price < 1000) {
        return res.status(400).send({
            message: "Validasi Gagal: price wajib bernilai bilangan bulat >= 1000."
        });
    }

    next();
};

app.get('/products', (req, res) => {
    res.send({ 
        message: "Endpoint ini hanya untuk menampilkan informasi. Gunakan POST/PUT/PATCH di Postman untuk menguji validasi data." 
    });
});

app.post('/products', validateProductData, (req, res) => {
    res.status(201).send({ 
        message: "Produk berhasil ditambahkan (Data Valid).",
        received_data: req.body
    });
});

app.put('/products/:id', validateProductData, (req, res) => {
    res.send({ 
        message: "Produk ID ${req.params.id} berhasil diubah (Data Valid).",
        received_data: req.body
    });
});

app.patch('/products/:id', validateProductData, (req, res) => {
    res.send({ 
        message: "Produk ID ${req.params.id} berhasil diperbarui (Data Valid).",
        received_data: req.body
    });
});

const list_user = ["gaspar", "andre", "alwin", "vicky"];

const addLog = (req, res, next) => {
    if (req.params.username === "favicon.ico") {
        return next();
    }

    console.log("Username:", req.params.username, new Date().toLocaleString());
    next();
};

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/about.html");
});

app.get("/:username", addLog, (req, res, next) => { 
    const username = req.params.username;
    
    if (!list_user.includes(username.toLowerCase())) {
        next("route"); 
    } else {
        next(); 
    }
}, (req, res, next) => {
    res.sendFile(__dirname + "/public/user.html");
});

app.get("/:username", (req, res, next) => {
    res.sendFile(__dirname + "/public/sorry.html");
});

app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
});