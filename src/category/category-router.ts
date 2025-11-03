import { Handler, Router } from "express";
import CategoryController from "./category-controller";
import { CategoryService } from "./category-service";
import logger from "../config/logger";
import { authenticate } from "../common/middlewares/authenticate";

const router = Router();

const categoryService = new CategoryService();
const cateroryController = new CategoryController(categoryService, logger);

router.post(
    "/",
    authenticate as Handler,
    cateroryController.createCategory.bind(cateroryController),
);

export default router;
