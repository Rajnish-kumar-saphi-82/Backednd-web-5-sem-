import app, { PORT, DUMMY } from "./src/app";
import { PORT as API_PORT } from "./src/configs/constant";
import { connectToMongoDB } from "./src/database/mongodb";

  connectToMongoDB();
app.listen(
    API_PORT, //start backed in this PORT 
    () => {
        console.log(`Server: http://localhost:${API_PORT}`); //backtick
    }
);
// execute: npx tsx --watch app.ts




//express: npx tsx --watch index.ts
//http://localhost:8089