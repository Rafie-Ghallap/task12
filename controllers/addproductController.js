const {productsData} = require('../models/products');
const addproduct = async (req, res) => {
    const {title, description , price, quantity } = req.body;
    if (!title || !description || !price || !quantity) {
        return res.json({message: "Title, Description, Price and Quantity are required"});
    }
    const checkProduct = await productsData.findOne({title});

    if (checkProduct) {
        return res.json({message: "Product already exists"});
    }

    const newProduct = new productsData({
        id: productsData.length + 1,
        title,
        description,
        price,
        quantity
    });

    await newProduct.save();

    return res.json({message: "Product added successfully"});
}
module.exports = {addproduct}
