import z from "zod";
import { createCategorySchema } from "./category-validator";

export interface Category {
    name: string;
    priceConfiguration: PriceConfiguration;
    attributes: [Attribute];
}

export interface PriceConfiguration {
    [key: string]: {
        priceType: "base" | "additional";
        availableOptions: [string];
    };
}
export interface Attribute {
    name: string;
    widgetType: "radio" | "switch";
    defaultValue: string;
    availableOptions: [string];
}

// Validator
export type CreateCategorySchemaType = z.infer<typeof createCategorySchema>;
