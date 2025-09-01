// controllers/homeController.js 
exports.getTypePage = (req, res) => {
    res.render('foodviews/type.ejs', {
        title: "ประเภทอาหาร : อาหารคาว"
    })
}