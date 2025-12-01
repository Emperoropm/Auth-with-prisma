import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();
const port = 3000;

app.listen(port,()=>{

    console.log("Running at "+port);
});

