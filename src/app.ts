import express, { Application, NextFunction, Request, Response } from "express";
import personRoutes from "./routes/person.route";
import userRouter from "./routes/user.route";
import cors from "cors";
import { success } from "zod";
import uploadsRoutes from './routes/upload.route';
import path from "path";

const app: Application = express();

const corsOptions ={
    origin: ["*"],  //
    successStatus: 200
}

app.use(cors(corsOptions));  // enable CORS for all routes

app.use(express.json()); //json input
app.use(express.urlencoded({ extended: true }));   //x-www-from-urlencoded
app.use("/uploads", express.static(path.join(__dirname,"../uploads")));



app.use("/api/v1/file", uploadsRoutes);





app.use("/api/persons",   // base path/prefix
    personRoutes   // router object
);

app.use(
    "/api/v1/auth", userRouter
);   //user related routes

const PORT: number = 8089;
app.get(
    "/", // path
    (req: Request, res: Response) => { //callback func 
        return res.send("hello, Typescript with Express!");
    }
);


app.get("/exception", (req: Request, res: Response) => {
    try {
        const logic: any = {};
        logic.user.find(); //simuate error 
    } catch(err: Error | any) {
        console.log("Error: ", err);
        return res.status(500).json({ message: "Exception Issue" });
    }
});


// global api handler
app.use(
    (req: Request, res: Response) => {
        return res.status(404).json({message: "API not found"});
    } 
);


// global error handler
app.use(
    (err: Error, re: Request, res: Response, next: NextFunction) => {
        console.error("error:", err);
        return res.status(500).json({message: "Internal Server Error"});
    }
);










// export techniques 
const DUMMY: string = "Dummy Export";
//export object
export {
    PORT,
    DUMMY
}

//default export - only one default export per file
export default app;







app.get(
    "/hello/world",
    (req: Request, res: Response) => {
        return res.send("Hello, World!");
    }
);

app.get(
    "/hello/world/:name", //:name -> route parameter/alias
    (req: Request, res: Response) => {
        // const name = req.params.name; //without destructuring
        const { name } = req.params;  //destructuring
        const { title, age } = req.query;
        //query params -> /hello/world/Saugat?title=MR&age=20
        return res.status(200).json(
            {
                message: `Hello, ${name}!`,
                title,
                age,
            }
        );
    }
);


''
app.get(
    "/api/products/:id/:category", 
    (req: Request, res: Response) => {
        
        const { id, category } = req.params;  
        const { sort, limit } = req.query;
        if (category != "electronics") {
            return res.status(400).send("invalid category");
        }
        return res.status(200).json(
            {
                id: '${id}',
                category: `${category}`,
                sort,
                limit,
            }
        );
    }
);



interface Person {
    id: number;
    name: string;
    age: number;
}

const dataset: Person[] = [
    { id: 1, name: "Saugat", age: 21},
    { id: 2, name: "Ram", age: 20},
    { id: 3, name: "Shyam", age: 31},
];

//1. get all persons
app.get("/api/persons", (req: Request, res: Response) => {
    //alter paginated
    return res.json(dataset);
});

//2. get one by ID - person
app.get("/api/persons/:id", (req: Request, res: Response) => {
    const { id } = req.params;  // route parameter
    const person = dataset.find(
        p => p.id === parseInt(id as string)
    );
    return res.json(person);
});

// 3. Create One Person
app.post("/api/persons", (req: Request, res: Response) => {
    const { name, age } = req.body; //body parameters/ client data
    const newPerson: Person = {
        id: dataset.length + 1,
        name,
        age
    }
    dataset.push(newPerson); //add to dataset
    return res.json(newPerson);
});


// 4. Update one person
// 4.1 put -> full update/ most update
// 4.2 -> patch -> partial update/ least update
app.put("/api/persons/:id", (req: Request, res: Response) => {
    const { id } = req.params;  //route arameter
    const { name, age } = req.body; //body parameters/ client data
    const personIndex = dataset.findIndex(
        p => p.id === parseInt(id as string)
    );
    if (personIndex === -1) {
        return res.json({ message: "Person not found" });
    }
    dataset[personIndex] = { id: parseInt(id as string), name, age }; //update person
    return res.json(dataset[personIndex]);
});

// 5. detete one Person
app.delete("/api/persons/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    const personIndex = dataset.findIndex(
        p => p.id === parseInt(id as string)
    );
    dataset.splice(personIndex, 1); //delete person
    return res.json({message: "Deleted "});
});







// import express from "express";

// const app = express();
// const PORT: number =8089;

// app.use(express.json());
// app.use(express.urlencoded({extended:true}));

// type Product = {
//     id:number;
//     name: string;
//     price: number;
//     category?: string;
// };

// const products: Product[] = [ 
//     { id: 1, name: "Laptop", price: 9999.99, category: "Electronics" },
//      { id: 2, name: "Desk Chair", price: 2498.49, category: "Furniture" }, 
//      { id: 3, name: "Coffee Mug", price: 12.99, category: "Kitchen" }, 
//      { id: 4, name: "Notebook", price: 40.99, category: "Stationery" }, 
//      { id: 5, name: "Headphones", price: 149.99, category: "Electronics" }, 
//     ];

//     //1. Get All products
//     app.get("/api/products", (req,res)=>{
//         return res.json(products);
//     });

//     //2.Get One Product
// app.get("/api/products/:id",(req, res) => {
//     const {id} = req.params;

//     const product = products.find(p => p.id === parseInt(id));

//     if(!product){
//         return res.status(404).json({ message: "Product not found"});
//     }
//     return res.json(product);
// });

// //3. Create Product(Post)

// app.post("/api/products",(req, res) =>{
//     const {name, price, category} = req.body;

//     const newProduct: Product = {
//         id: products.length +1,
//         name: name ?? "Unkhown Product",
//         price: price ?? 0,
//         category,
//     }
//     products.push(newProduct);
//     return res.status(201).json(newProduct);
// });

// //Update Product (PUT)
// app.put("/api/products/:id", (req, res) => { 
//     const { id } = req.params;
//      const { name, price, category } = req.body;
//       const productIndex = products.findIndex(p => p.id === parseInt(id as string));
//         if (productIndex === -1) { return res.status(404).json({ message: "Product not found" }); 
//     } 
//     products[productIndex] = { id: parseInt(id as string), 
//         name: name ?? "Unknown Product",
//          price: price ?? 0,
//           category,
//          }; return res.json(products[productIndex]); 
//         });


//       //5. Delete a product
//    app.delete("/api/products/:id", (req, res) => {
//      const { id } = req.params;
//       const productIndex = products.findIndex(p => p.id === parseInt(id as string));
//        if (productIndex === -1) { return res.status(404).json({ message: "Product not found" }); 
//     } products.splice(productIndex, 1); 
//     return res.json({ message: "Deleted" });
//  }); 
 
 
//  // Global 404 handler

//   app.use((req, res) => { 
//     return res.status(404).json({ message: "API not found" });
//  });





//     // start server
// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });




// app.listen(
//     PORT, //start backend in this port
//     () => {
//         console.log(`Server: http://localhost:${PORT}`);   //backtick
//     }
// );

// //express: npx tsx --watch app.ts