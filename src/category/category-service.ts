import { CreateCategorySchemaType } from "./category-types";
import CategoryModel from "./category-model";

export class CategoryService {
    async create(data: CreateCategorySchemaType) {
        // Convert the priceConfiguration object to a Map

        const newCategory = new CategoryModel({
            name: data.name,
            priceConfiguration: data.priceConfiguration,
            attributes: data.attributes,
        });

        await newCategory.save();
        return newCategory;
    }
}
