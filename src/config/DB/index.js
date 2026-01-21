const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: "web_BMI",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ✅ TEST KẾT NỐI
pool.getConnection()
    .then(conn => {
        console.log("✅ Kết nối MySQL THÀNH CÔNG!");
    })
    .catch(err => {
        console.error("❌ Kết nối MySQL THẤT BẠI!");
    });
module.exports = pool; // Xuất pool thay vì một hàm
