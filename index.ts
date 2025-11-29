// import express, { Application, Request, Response } from 'express';

// const app: Application = express();
// const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// app.get('/', (req: Request, res: Response) => {
//   res.send('Welcome to the Express TypeScript App!');
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

import express, {Request,Response} from "express";
import sequelize from "./config/sequelize";
import User from "./model/user";






const app = express();
const PORT = 3000;
app.use(express.json());



const products = [{
  id: 1,
  name:"Laptop",
  category: "Electronics",
  price: 999.99
},
{
  id : 2,
  name : "cart",
  category: "Vehicles",
  price: 3000.00
},
{
  id: 3,
  name: "Headphones",
  category: "Elctronics",
  price: 199.99
}]

app.get("/", (req, res) => {
  res.send("Hello, TypeScript + Express!");
});

app.get("/products", (req:Request, res: Response) => {
  console.log(req.query);
  const category = req.query.category as string|undefined;
  const price = req.query.price as string| undefined;

  if(category){
    const filteredProducts = products.filter((product)=> product.category.toLowerCase() === category.toLowerCase())
   
   
    return res.json({
      message: "Product List",
      products:filteredProducts 
     })
}
 return res.json({
  message: "Products retrieved successfully",
  products: products
 })
});
  

app.get("/products/:id",(req:Request,res:Response)=>{
  const id = parseInt(req.params.id);
  const product = products.find((p)=> p.id === id);
  if(!product){
    return res.status(404).json({
      message: "Product not found"
    })
  }
  return res.json({
    message: "Product retrieved successfully",
    product: product
  })
})


// app.post("/products",(req:Request,res:Response)=>{
//   const newProduct = req.body;
  
//   const UpdatedProducts = {...newProduct, id : products.length + 1};
//   products.push(UpdatedProducts);

//   return res.status(201).json({
//     message: "Product created successfully",
//     product: UpdatedProducts
//   })

// })


app.post("/products", (req: Request, res: Response) => {
  const newProduct = req.body;

  const updatedProduct = { ...newProduct, id: products.length + 1 };
  products.push(updatedProduct);

  return res.status(201).json({
    message: "Product created successfully",
    product: updatedProduct,
  });
});



app.patch("/products/:id",(req:Request,res:Response)=>{
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex((p)=> p.id === id);
  if(productIndex === -1){
    return res.status(404).json({
      message: "Product not found"
    })
  }
  const updatedData = req.body;
  const updatedProduct = {...products[productIndex], ...updatedData};
  products[productIndex] = updatedProduct;

  return res.json({
    message: "Product updated successfully",
    product: updatedProduct
  })
})


app.listen(PORT, async() => {
  await User.sync();
  await sequelize.authenticate();
  console.log(`Server running on http://localhost:${PORT}`);
});


