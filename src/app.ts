import express, { Request, Response } from "express";
import { globalErrorHandler } from "./common/middlewares/globalErrorHandler";
import categoryRoutes from "./category/category-router";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/categories", categoryRoutes);

app.get("/", (req: Request, res: Response) => {
    return res.json({
        message: "Catalog Service is up and running",
    });
});

app.use(globalErrorHandler);

export default app;
