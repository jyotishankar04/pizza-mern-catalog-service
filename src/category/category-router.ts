import { Router } from "express";
import CategoryController from "./category-controller";
import { CategoryService } from "./category-service";
import logger from "../config/logger";

const router = Router();

const categoryService = new CategoryService();
const cateroryController = new CategoryController(categoryService, logger);

router.post("/", cateroryController.createCategory.bind(cateroryController));

export default router;
