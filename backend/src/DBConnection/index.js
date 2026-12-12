const mysql = require("mysql")
require('dotenv').config()

const DBConection = ()=>{
    const db = mysql.createConnection({
        host:process.env.DB_HOST,
        user:process.env.DB_USER,
        password:process.env.DB_PWD,
        database:process.env.DB_DB
    })
    return {db}
}

module.exports = DBConection