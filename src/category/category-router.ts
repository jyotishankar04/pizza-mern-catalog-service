import { Handler, Router } from "express";
import CategoryController from "./category-controller";
import { CategoryService } from "./category-service";
import logger from "../config/logger";
import { authenticate } from "../common/middlewares/authenticate";
import { canAccess } from "../common/middlewares/canAccess";

const router = Router();

const categoryService = new CategoryService();
const cateroryController = new CategoryController(categoryService, logger);

router.post(
    "/",
    authenticate as Handler,
    canAccess(["admin"]),
    cateroryController.createCategory.bind(cateroryController),
);

export default router;
