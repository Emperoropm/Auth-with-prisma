import express from "express";
import ProductRouter from "./product/route/product.route";
import AuthRouter from "./auth/route/auth.route";
const app = express();

app.use(express.json());
app.use("/auth",AuthRouter);
app.use("/product",ProductRouter);


export default app;