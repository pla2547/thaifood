const express = require('express');
const path = require('path');
const mysql = require('mysql2');   // ✅ ต้องเพิ่มตรงนี้

const app = express();
const homeRoutes = require('./routes/homeRoutes');
const foodRoutes = require('./routes/foodRoutes');
const typeRoutes = require('./routes/typeRoutes');

// configure middleware 
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// routes for the app  
app.use('/', homeRoutes);
app.use('/food', foodRoutes);
app.use('/type', typeRoutes);

// สร้างการเชื่อมต่อกับฐานข้อมูล MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'foodthaidb'
});

// เชื่อมต่อกับฐานข้อมูล
db.connect((err) => {
  if (err) throw err;
  console.log('connect to database');
});

// กำหนดให้ db เป็น global
global.db = db;

// Start server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
