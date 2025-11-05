import { NextFunction, Request, Response } from "express";
import {
    createCategorySchema,
    updateCategorySchema,
} from "./category-validator";
import createHttpError from "http-errors";
import { CategoryService } from "./category-service";
import { Logger } from "winston";

class CategoryController {
    constructor(
        private readonly categoryService: CategoryService,
        private readonly logger: Logger,
    ) {}
    async createCategory(req: Request, res: Response, next: NextFunction) {
        try {
            const body = await createCategorySchema.safeParseAsync(req.body);
            if (!body.success) {
                return next(createHttpError(400, body.error.issues[0].message));
            }

            const { name, priceConfiguration, attributes } = body.data;

            const category = await this.categoryService.create({
                name,
                priceConfiguration,
                attributes,
            });

            this.logger.info(`Category ${category.name} created`);
            return res.json({
                message: `Category ${category.name} created`,
                data: {
                    id: category._id,
                },
            });
        } catch (error) {
            this.logger.error("Error creating category:", error);
            return next(createHttpError(500, "Failed to create category"));
        }
    }
    async getCategories(req: Request, res: Response, next: NextFunction) {
        try {
            const categories = await this.categoryService.getAllCategories();
            return res.json({
                success: true,
                message: "Categories fetched successfully",
                data: categories,
            });
        } catch (error) {
            this.logger.error("Error getting categories:", error);
            return next(createHttpError(500, "Failed to get categories"));
        }
    }
    async getCategory(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const category = await this.categoryService.getCategoryById(id);
            return res.json({
                success: true,
                message: "Category fetched successfully",
                data: category,
            });
        } catch (error) {
            this.logger.error("Error getting category:", error);
            return next(createHttpError(500, "Failed to get category"));
        }
    }
    async update(req: Request, res: Response, next: NextFunction) {
        // const { id } = req.params;
        try {
            const body = await updateCategorySchema.safeParseAsync(req.body);
            if (!body.success) {
                return next(createHttpError(400, body.error.issues[0].message));
            }
            // const { name, priceConfiguration, attributes } = body.data;
            // const category = await this.categoryService.update(id, {
            //     name,
            //     priceConfiguration,
            //     attributes,
            // });
            return res.json({
                success: true,
                message: "Category updated successfully",
                // data: category,
            });
        } catch (error) {
            this.logger.error("Error updating category:", error);
            return next(createHttpError(500, "Failed to update category"));
        }
    }
}

export default CategoryController;
