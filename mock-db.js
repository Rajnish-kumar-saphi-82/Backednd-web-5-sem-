// Task, Create a CRUD application to simulate api behaviour/functions
// make use of list function, promise, async-await
// let products = [
//     { id: 101, name: "Laptiop", price: 50000 },
//     { id: 102, name: "Mobile", price: 20000 },
//     { id: 103, name: "Tablet", price: 30000 },
//     { id: 104, name: "Monitor", price: 15000 }
// ]



// your application should be 6 functions to perform CRUD operations using Promise
// 1. createProduct 
// -- takes product object as argument and add to products array
// -- check if id is present, if yes, reject with error
// -- if name is missing, replace with "Unknown Product" 
// -- if price is missing, replace with 0
// 2. getProducts, 
// -- returns all products after 2 seconds delay using Promise
// 3. getProductById, 
// -- takes id as argument and returns product with that id after 1 second delay 
// using Promise, if not found, reject with error
// 4. searchProduct,
// -- takes name as argument and returns all products that match the name
// 5. updateProduct, 
// -- takes id and update object as arguments, 
// finds product by id and updates it with the update object, 
// if not found, reject with error
// 6. deleteProduct
// -- takes id as argument and deletes product with that id,
// if not found, reject with error, if deleted, resolve with success message


// run this application using, 
// npm run start-mock-db



// let products = [
//     { id: 101, name: "Laptop", price: 50000 },
//     { id: 102, name: "Mobile", price: 20000 },
//     { id: 103, name: "Tablet", price: 30000 },
//     { id: 104, name: "Monitor", price: 15000 }
// ]

// const products =[];

// const createProduct =async(product) => {

//     new promise = promise((resolve, reject) => {// if  give then using resolve other wise using reject
//         if(!product.id){
//             reject(new Error("Rejected not found ID"));// if id is not give then show thios okay
//         }
//         if(!product.price){
//             product.price=0
//         }

//            if(!product.name){
//             product.name="Unknown product";
//         }
//         products.push(product)
//         resolve(product);
//     }) 
// }




// // const createProduct = (product) => {
// //     return new Promise((resolve, reject) => {
// //         const existingProduct = products.find(p => p.id === product.id)
// //         if (existingProduct) {
// //             reject(new Error(`Product with id ${product.id} already exists`))
// //             return
// //         }
// //         const newProduct = {
// //             id: product.id,
// //             name: product.name || "Unknown Product",
// //             price: product.price || 0
// //         }
// //         products.push(newProduct)
// //         resolve(newProduct)
// //     })
// // }

// // // 2. getProducts
// // const getProducts = () => {
// //     return new Promise((resolve) => {
// //         setTimeout(() => {
// //             resolve(products)
// //         }, 2000)
// //     })
// // }





// // // 3. getProductById
// // const getProductById = (id) => {
// //     return new Promise((resolve, reject) => {
// //         setTimeout(() => {
// //             const product = products.find(p => p.id === id)
// //             if (!product) {
// //                 reject(new Error(`Product with id ${id} not found`))
// //                 return
// //             }
// //             resolve(product)
// //         }, 1000)
// //     })
// // }

// // // 4. searchProduct
// // const searchProduct = (name) => {
// //     return new Promise((resolve) => {
// //         const matchedProducts = products.filter(p => 
// //             p.name.toLowerCase().includes(name.toLowerCase())
// //         )
// //         resolve(matchedProducts)
// //     })
// // }

// // // 5. updateProduct
// // const updateProduct = (id, updateObj) => {
// //     return new Promise((resolve, reject) => {
// //         const index = products.findIndex(p => p.id === id)
// //         if (index === -1) {
// //             reject(new Error(`Product with id ${id} not found`))
// //             return
// //         }
// //         products[index] = { ...products[index], ...updateObj }
// //         resolve(products[index])
// //     })
// // }

// // // 6. deleteProduct
// // const deleteProduct = (id) => {
// //     return new Promise((resolve, reject) => {
// //         const index = products.findIndex(p => p.id === id)
// //         if (index === -1) {
// //             reject(new Error(`Product with id ${id} not found`))
// //             return
// //         }
// //         products.splice(index, 1)
// //         resolve(`Product with id ${id} deleted successfully`)
// //     })
// // }

// // // Main function to run the application
// // const runApp = async () => {
// //     console.log("=== CRUD Application - Mock DB ===\n")

// //     // Get all products
// //     console.log("1. Getting all products (2 sec delay)...")
// //     const allProducts = await getProducts()
// //     console.log("All Products:", allProducts)

// //     // Get product by ID
// //     console.log("\n2. Getting product by ID 102 (1 sec delay)...")
// //     const product = await getProductById(102)
// //     console.log("Found Product:", product)

// //     // Search product
// //     console.log("\n3. Searching for 'tab'...")
// //     const searchResults = await searchProduct("tab")
// //     console.log("Search Results:", searchResults)

// //     // Create product
// //     console.log("\n4. Creating new product...")
// //     const newProduct = await createProduct({ id: 105, name: "Keyboard", price: 5000 })
// //     console.log("Created Product:", newProduct)

// //     // Create product with missing fields
// //     console.log("\n5. Creating product with missing name and price...")
// //     const incompleteProduct = await createProduct({ id: 106 })
// //     console.log("Created Incomplete Product:", incompleteProduct)

// //     // Update product
// //     console.log("\n6. Updating product 101...")
// //     const updatedProduct = await updateProduct(101, { name: "Gaming Laptop", price: 80000 })
// //     console.log("Updated Product:", updatedProduct)

// //     // Delete product
// //     console.log("\n7. Deleting product 104...")
// //     const deleteMsg = await deleteProduct(104)
// //     console.log(deleteMsg)

// //     // Show final products list
// //     console.log("\n8. Final Products List:")
// //     const finalProducts = await getProducts()
// //     finalProducts.forEach(p => console.log(`  - [${p.id}] ${p.name}: Rs.${p.price}`))

// //     // Error handling examples
// //     console.log("\n9. Error Handling Examples:")

// //     // Try to create duplicate
// //     try {
// //         await createProduct({ id: 101, name: "Duplicate", price: 100 })
// //     } catch (err) {
// //         console.log("Duplicate Error:", err.message)
// //     }

// //     // Try to get non-existent product
// //     try {
// //         await getProductById(999)
// //     } catch (err) {
// //         console.log("Not Found Error:", err.message)
// //     }

// //     // Try to delete non-existent product
// //     try {
// //         await deleteProduct(999)
// //     } catch (err) {
// //         console.log("Delete Error:", err.message)
// //     }
// // }

// // your application should be 6 functions to perform CRUD operations using Promise
// // 1. createProduct 
// // -- takes product object as argument and add to products array
// // -- check if id is present, if yes, reject with error
// // -- if name is missing, replace with "Unknown Product" 
// // -- if price is missing, replace with 0
// // 2. getProducts, 
// // -- returns all products after 2 seconds delay using Promise
// // 3. getProductById, 
// // -- takes id as argument and returns product with that id after 1 second delay 
// // using Promise, if not found, reject with error
// // 4. searchProduct,
// // -- takes name as argument and returns all products that match the name
// // 5. updateProduct, 
// // -- takes id and update object as arguments, 
// // finds product by id and updates it with the update object, 
// // if not found, reject with error
// // 6. deleteProduct
// // -- takes id as argument and deletes product with that id,
// // if not found, reject with error, if deleted, resolve with success message


// // your application should be 6 functions to perform CRUD operations using Promise
// let products = [
//   { id: 101, name: "Laptiop", price: 50000 },
//   { id: 102, name: "Mobile", price: 20000 },
//   { id: 103, name: "Tablet", price: 30000 },
//   { id: 104, name: "Monitor", price: 15000 }
// ]
// // your application should be 6 functions to perform CRUD operations using Promise
// // 1. createProduct 

// const createProduct = (product) => {

//   return new Promise((resolve, reject) => {
//     if (!product.id) {
//       reject(new Error("Rejected not found ID"))
//     }
//     if (!product.price) {
//       product.price = 0
//     }
//     if (!product.name) {
//       product.name = "Unknown Product"
//     }
//     products.push(product)
//     resolve(product)
//   })
// }

// createProduct({ id: 10, price: 324 }).then((value) => {
//   console.log(value)
// }).catch((error) => console.log(error))

// // 2. getProducts, 
// const getProducts = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(products)
//     }, 2000);
//   })
// }
// getProducts().then((output) => console.log(output))

// // 3. getProductById, 
// const getProductById = (id) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.find((item) => item.id == id)

//     if (!product_id) {
//       reject(new Error("Not found id"))
//     }

//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }

// // 4. searchProduct,
// const searchProduct = (name) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.filter((item) => item.name == name)
//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }

// // 5. updateProduct, 
// const updateProduct = (id, name) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.find((item) => item.id == id)
//     product_id.name = name
//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }

// // 6. deleteProduct
// const deleteProduct = (id) => {
//   return new Promise((resolve, reject) => {
//     const productsall = products.filter((item) => item.id != id)
//     if (!productsall) {
//       reject(new Error("Not found id"))
//     }
//     products = productsall
//     setTimeout(() => {
//       resolve(productsall)
//     }, 1000);

//   })
// }


// // run this application using, 
// // npm run start-mock-db



// // Task, Create a CRUD application to simulate api behaviour/functions
// // make use of list function, promise, async-await
// let products = [
//   { id: 101, name: "Laptiop", price: 50000 },
//   { id: 102, name: "Mobile", price: 20000 },
//   { id: 103, name: "Tablet", price: 30000 },
//   { id: 104, name: "Monitor", price: 15000 }
// ]
// // your application should be 6 functions to perform CRUD operations using Promise
// // 1. createProduct 

// const createProduct = (product) => {

//   return new Promise((resolve, reject) => {

//     // if there is no idea then throw error
//     if (!product.id) {
//       reject(new Error("Rejected not found ID"))
//     }

//     // if there is no price then make it 0
//     if (!product.price) {
//       product.price = 0
//     }

//     // if there is no name then put default value as unknown product
//     if (!product.name) {
//       product.name = "Unknown Product"
//     }

//     // after that push it into original products array
//     products.push(product)

//     // and return that product
//     resolve(product)

//   })


// }

// createProduct({ id: 10, price: 324 }).then((value) => {
//   console.log(value)
// }).catch((error) => console.log(error))
// // -- takes product object as argument and add to products array
// // -- check if id is present, if yes, reject with error
// // -- if name is missing, replace with "Unknown Product" 
// // -- if price is missing, replace with 0
// // 2. getProducts, 
// const getProducts = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(products)
//     }, 2000);
//   })
// }
// getProducts().then((output) => console.log(output))
// // -- returns all products after 2 seconds delay using Promise

// // 3. getProductById, 
// const getProductById = (id) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.find((item) => item.id == id)

//     if (!product_id) {
//       reject(new Error("Not found id"))
//     }

//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }
// // -- takes id as argument and returns product with that id after 1 second delay 
// // using Promise, if not found, reject with error
// // 4. searchProduct,

// const searchProduct = (name) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.filter((item) => item.name == name)
//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }

// // -- takes name as argument and returns all products that match the name
// // 5. updateProduct, 

// const updateProduct = (id, name) => {
//   return new Promise((resolve, reject) => {
//     const product_id = products.find((item) => item.id == id)
//     product_id.name = name
//     setTimeout(() => {
//       resolve(product_id)
//     }, 1000);

//   })
// }

// // -- takes id and update object as arguments, 
// // finds product by id and updates it with the update object, 
// // if not found, reject with error
// // 6. deleteProduct

// const deleteProduct = (id) => {
//   return new Promise((resolve, reject) => {
//     const productsall = products.filter((item) => item.id != id)
//     if (!productsall) {
//       reject(new Error("Not found id"))
//     }
//     products = productsall
//     setTimeout(() => {
//       resolve(productsall)
//     }, 1000);

//   })
// }


// run this application using, 
// npm run start-mock-db



let products = [
  { id: 101, name: "Laptop", price: 50000 },
  { id: 102, name: "Mobile", price: 20000 },
  { id: 103, name: "Tablet", price: 30000 },
  { id: 104, name: "Monitor", price: 15000 }
];

//1. createProduct  

const createProduct = (product) => {
  return new Promise((resolve, reject) => {
    const exists = products.find(p => p.id === product.id);

    if (exists) {
      return reject(new Error("ID already exists"));
    }

    if (!product.name) product.name = "Unknown Product";
    if (!product.price) product.price = 0;

    products.push(product);
    resolve(product);
  });
};

//2. getProducts
const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 2000);
  });
};

// 3. getProductById, 
const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find(p => p.id === id);

      if (!product) {
        return reject(new Error("Product not found"));
      }

      resolve(product);
    }, 1000);
  });
};

//4. searchProduct,
const searchProduct = (name) => {
  return new Promise((resolve) => {
    const result = products.filter(p =>
      p.name.toLowerCase().includes(name.toLowerCase())
    );
    resolve(result);
  });
};

 //5. updateProduct,
const updateProduct = (id, updateObj) => {
  return new Promise((resolve, reject) => {
    const product = products.find(p => p.id === id);

    if (!product) {
      return reject(new Error("Product not found"));
    }

    Object.assign(product, updateObj);

    resolve(product);
  });
};

// 6. deleteProduct
const deleteProduct = (id) => {
  return new Promise((resolve, reject) => {
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      return reject(new Error("Product not found"));
    }

    products.splice(index, 1);

    resolve("Product deleted successfully");
  });
};


