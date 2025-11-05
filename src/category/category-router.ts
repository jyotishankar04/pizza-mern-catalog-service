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
router.get("/", cateroryController.getCategories.bind(cateroryController));

router.get("/:id", cateroryController.getCategory.bind(cateroryController));

router.patch(
    "/:id",
    authenticate as Handler,
    canAccess(["admin"]),
    cateroryController.update.bind(cateroryController),
);

export default router;
