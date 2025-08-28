const {app} = require('./index');
const {login} = require('./controllers/loginController')
const {register} = require('./controllers/registerController')
const {logout} = require('./controllers/logoutController')
const {sendOtp} = require('./controllers/sendOtpController')
const {newPassword} = require('./controllers/newPasswordController') 

const {addproduct} = require('./controllers/addproductController')
const {products} = require('./controllers/productsController')
const {idproduct} = require('./controllers/idproductController')
const {editproduct} = require('./controllers/editproductController')
const {deleteproduct} = require('./controllers/deleteproductController')



app.post('/login', login)
app.post('/register', register)
app.post('/logout', logout)
app.post('/send-otp', sendOtp)
app.post('/new-password', newPassword)
app.post('/add-product', addproduct)
app.get('/products', products)
app.get('/products/:id', idproduct)
app.put('/edit-product/:id', editproduct)
app.delete('/delete-product', deleteproduct)