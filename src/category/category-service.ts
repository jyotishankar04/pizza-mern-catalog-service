import { CreateCategorySchemaType } from "./category-types";
import CategoryModel from "./category-model";
// import { UpdateCategorySchemaType } from "./category-validator";

export class CategoryService {
    async create(data: CreateCategorySchemaType) {
        const newCategory = new CategoryModel({
            name: data.name,
            priceConfiguration: data.priceConfiguration,
            attributes: data.attributes,
        });

        await newCategory.save();
        return newCategory;
    }

    async getAllCategories() {
        const categories = await CategoryModel.find();
        return categories;
    }

    async getCategoryById(id: string) {
        const category = await CategoryModel.findById(id);
        return category;
    }

    // async update(id: string, data: UpdateCategorySchemaType) {
    //     const previousData = await CategoryModel.findById(id);
    //     if (!previousData) {
    //         throw new Error("Category not found");
    //     }

    //     // Convert Mongoose Map to plain object and strip internal keys
    //     // const cleanPreviousPriceConfig: Record<string, any> = {};
    //     // previousData.priceConfiguration.forEach((value, key) => {
    //     //     if (!key.startsWith("$")) {
    //     //         cleanPreviousPriceConfig[key] = value;
    //     //     }
    //     // });

    //     const updateData: any = {
    //         name: data.name ?? previousData.name,
    //     };

    //     if (data.priceConfiguration) {
    //         // Merge incoming priceConfiguration while preserving existing valid keys
    //         updateData.priceConfiguration = {
    //             ...cleanPreviousPriceConfig,
    //             ...data.priceConfiguration,
    //         };
    //     } else {
    //         updateData.priceConfiguration = previousData.priceConfiguration;
    //     }

    //     if (data.attributes) {
    //         updateData.attributes = data.attributes.map((attr, index) => {
    //             const prevAttr = previousData.attributes?.[index] || {};
    //             return {
    //                 name: attr.name ?? prevAttr.name,
    //                 widgetType: attr.widgetType ?? prevAttr.widgetType,
    //                 defaultValue: attr.defaultValue ?? prevAttr.defaultValue,
    //                 availableOptions: attr.availableOptions ?? prevAttr.availableOptions,
    //             };
    //         });
    //     } else {
    //         updateData.attributes = previousData.attributes;
    //     }

    //     const updatedCategory = await CategoryModel.findByIdAndUpdate(
    //         id,
    //         updateData,
    //         { new: true }
    //     );

    //     return updatedCategory;
    // }
}
