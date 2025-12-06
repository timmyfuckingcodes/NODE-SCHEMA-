// import express, { Application, Request, Response } from 'express';

// const app: Application = express();
// const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// app.get('/', (req: Request, res: Response) => {
//   res.send('Welcome to the Express TypeScript App!');
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

import express, {NextFunction, Request,Response} from "express";
import sequelize from "./config/sequelize";
import User from "./models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { hash } from "crypto";
import errorHandler from "./errorHandler";
import authRouter from "./route/auth";





const app = express();
const PORT = 3000;
app.use(express.json());

const getProducts = undefined;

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

app.post("/auth/register", async(req:Request,res:Response)=>{
const {firstName, lastName, email, password} = req.body;
try{
  const existingUser = await User.findOne({where: {email}});
  if(existingUser){
    return res.status(400).json({
      message: "User with this email already exists"
    })
  }

   const  hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    firstName,
    lastName,
    email,
    password :hashedPassword
  });

  const editedResponse ={
    id: newUser.id,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    email: newUser.email
  }

  return res.status(201).json({
    message: "User registered successfully",
    user: editedResponse
  })
}catch(error){
  return res.status(500).json({
    message: "Internal server error",
    error: error
  })
}
});


// app.post("/products",(req:Request,res:Response)=>{
//   const newProduct = req.body;
  
//   const UpdatedProducts = {...newProduct, id : products.length + 1};
//   products.push(UpdatedProducts);

//   return res.status(201).json({
//     message: "Product created successfully",
//     product: UpdatedProducts
//   })

//};


app.post("/products", (req: Request, res: Response) => {
  const newProduct = req.body;

  const updatedProduct = { ...newProduct, id: products.length + 1 };
  products.push(updatedProduct);

  return res.status(201).json({
    message: "Product created successfully",
    product: updatedProduct,
  });
});

app.get("/product/error",async(req:Request,res:Response,next:NextFunction)=>{
  try{
    const user = getProducts;
    if(!user){
      throw new Error("Simulated server error");
    }
    
    res.status(200).json({id:1, name:"Sample Product"});
  }
  catch(error){
   return next(error);
  }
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


app.post("/auth/login", async(req:Request,res:Response)=>{
  const {email, password} = req.body;
  
  try{

   if(!email || !password){
      return res.status(400).json({
        message: "Email and password are required"
      })
}
    const user = await User.findOne({where: {email}});
    if(!user){
      return res.status(400).json({
        message: "Invalid email or password"
      })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
      return res.status(400).json({
        message: "Invalid email or password"
      })
    }

    // const token = jwt.sign({id: user.id, email: user.email}, "your_jwt_secret", {expiresIn: "1h"});
   const token = jwt.sign({id:user.id, email: user.email}, "your_jwt_secret", {expiresIn: "1h"});
    return res.json({
      message: "Login successful",
      token: token
    })
  }
  catch(error){
    return res.status(500).json({
      message: "Internal server error",
      error: error
    })
  }

}
)
app.use(errorHandler);
app.use("/auth", authRouter);
app.listen(PORT, async() => {
  await sequelize.authenticate();
  console.log(`Server running on http://localhost:${PORT}`);
});


