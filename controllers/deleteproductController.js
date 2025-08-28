const {productsData} = require('../models/products');
const deleteproduct = async (req, res) => {
   const {title} = req.body;
    const product = await productsData.findOne({ title });
    if (!product) {
        return res.json({ message: "Product not found" });
    }

    await productsData.deleteOne({ title });

    return res.json({ message: "Product deleted successfully" });
}
module.exports = { deleteproduct }