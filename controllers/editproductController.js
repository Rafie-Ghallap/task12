const {productsData} = require('../models/products');
const editproduct = async(req,res) =>{
    const {id} = req.params;
    const {title, description, price, quantity} = req.body;

    if (!title || !description || !price || !quantity) {
        return res.json({message: "Title, Description, Price and Quantity are required"});
    }

    const product = await productsData.findOne({id});
    if (!product) {
        return res.json({message: "Product not found"});
    }

    await productsData.updateOne({id}, { title, description, price, quantity });

    return res.json({message: "Product updated successfully"});
}
module.exports = {editproduct}