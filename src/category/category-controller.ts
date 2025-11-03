import { NextFunction, Request, Response } from "express";
import { createCategorySchema } from "./category-validator";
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
}

export default CategoryController;
