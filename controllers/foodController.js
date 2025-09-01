// controllers/foodController.js
// ฟังก์ชัน getFoodPage สำหรับแสดงหน้ารายการอาหาร (food Page)
exports.getFoodPage = (req, res) => {
    // คำสั่ง SQL ดึงข้อมูลทั้งหมดจากตาราง foodthai และเรียงลำดับตาม id จากน้อยไปมาก
    let resquery = "SELECT * FROM foodthai ORDER BY id ASC";

    // สั่ง query ไปยังฐานข้อมูล เก็บผลลัพธ์ไว้ใน result
    db.query(resquery, (err, result) => {
        if (err) {
            // ถ้ามี error จะ redirect กลับไปหน้าแรก (/)
            res.redirect('/');
        } else {
            // ถ้า query สำเร็จ จะ render หน้า food.ejs โดยส่งค่าตัวแปรไปด้วย:
            // - title และ food (ผลลัพธ์ข้อมูลที่ดึงมาจากตาราง foodthai)
            res.render('foodviews/food', {
                title: "รายการอาหารไทย",
                food: result
            });
        }
    });
};
