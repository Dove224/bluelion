const db= msql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "hrbd"
});

const pool= new Pool({
    user: "postgres",
    host: "localhost",
    database: "hrbd",
    password: "",
    port: 5432
});

const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");
const { Pool } = require("undici-types");

const app= express();
const db = new sqlite3.Database("./hr.db");

app.use(cors());
app.use(bodyParser.json());

//create table if not exists
db.run('CREATE TABLE IF NOT EXIST employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL)');

//Get all employees
app.get("/employees", (req, res) => {
    db.all("SELECT * ROM employees"), [], (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    }
});
//edit employee
app.put("/empployees/:id",(req,res) => {
    const {name, role} = req.body;
    db.run("UPDATE employees SET name= ?, role=? WHERE id=?", [name,role, req.params.id], function(err){
        if (err) return res.status(500).json({error: err.message});
        res.json({update: this.changes});
    });
});

//Delete employee
app.delete("/employees/:id", (req,res) => {
    db.run("DELETE FROM employees WHERE id=?",[req.params.id], function(err){
    if (err)return res.status(500).json({error: err.message});
    res.json({delete:this.changes});  
    });
});

app.listen(3000, () => console.log("Server running on http://Localhost:3000"));

