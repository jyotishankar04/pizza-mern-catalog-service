import z from "zod";

export const createCategorySchema = z.object({
    name: z
        .string({ message: "Name is required" })
        .min(1, { message: "Name is required" }),
    priceConfiguration: z.record(
        z.string(), // Key names like "Size", "Crust"
        z.object({
            priceType: z.enum(["base", "additional"]),
            availableOptions: z.array(z.string()),
        }),
    ),
    attributes: z.array(
        z.object({
            name: z.string(),
            widgetType: z.enum(["radio", "switch"]),
            defaultValue: z.any(),
            availableOptions: z.array(z.string()),
        }),
    ),
});
