const {productsData} = require('../models/products');
const products = async (req, res) => {
    const allProducts = await productsData.find();
    if (allProducts.length === 0) {
        return res.json({message: "No products found"});
    }
    return res.json( allProducts );
}
module.exports = {products}