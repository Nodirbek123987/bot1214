
import express from "express"; 
import cors from "cors"; 
const app = express(); 
app.use(cors()); 
app.use(express.json()); 
let products = [ 
 { id: 1, name: "Olma", price: 5000},
 { id: 2, name: "Banan", price: 10000},
];

// GET Barcha mahsulotlar
app.get("/products", (req, res) => {
res.json(products);
});

// POST Yangi mahsulot qo'shish
app.post("/products", (req, res) => {
const { name, price } = req.body;
const newProduct = { id: products.length + 1, name, price };
products.push(newProduct);
res.json(newProduct);
});
// PUT - Mahsulotni yangilash (masalan narxni)
app.put("/products/:id", (req, res) => {
    const {id} = req.params;
    const { name, price } = req.body;
    
    const product = products.find((p) => p.id === Number(id));
    
    if (!product) {
    return res.status(404).json({ message: "Mahsulot topilmadi!" });
    }
    if (name) product.name = name;
    if (price) product.price = price;
    
    res.json({
    message: "✅ Mahsulot yangilandi!",
    updatedProduct: product,
    });
    });
    
    // DELETE - Mahsulotni o'chirish
    app.delete("/products/:id", (req, res) => {
    const { id } = req.params;
    const index = products.findIndex((p) => p.id === Number(id));
    
    if (index === -1) {
    return res.status(404).json({message: "Mahsulot topilmadi!" });
    }
    const deletedProduct = products.splice(index, 1);
    res.json({
    message: "✅ Mahsulot o'chirildi!",
    deletedProduct: deletedProduct[0],
    });
    });
    
    const PORT = 3000;
    app.listen(PORT, () => {
    console.log(`serer is running on http://localhost:${PORT}`);
    });    
