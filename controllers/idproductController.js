const {productsData} = require('../models/products');
const idproduct = async (req, res) => {
    const { id } = req.params;
    const product = await productsData.findOne({ id });
    if (!product) {
        return res.json({ message: "Product not found" });
    }
    return res.json(product);
}
module.exports = { idproduct }
