const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database : "yd"
});

db.connect(err=>{
    if(err){
        console.error("mysql connection failed")
    }else{
        console.log("Mysql connected")
    }
});

module.exports = db;