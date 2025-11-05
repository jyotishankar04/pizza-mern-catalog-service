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

export const updateCategorySchema = z.object({
    name: z
        .string({ message: "Name is required" })
        .min(1, { message: "Name is required" })
        .optional(),
    priceConfiguration: z
        .record(
            z.string(), // Key names like "Size", "Crust"
            z.object({
                priceType: z.enum(["base", "additional"]).optional(),
                availableOptions: z.array(z.string()).optional(),
            }),
        )
        .optional(),
    attributes: z
        .array(
            z.object({
                name: z.string().optional(),
                widgetType: z.enum(["radio", "switch"]).optional(),
                defaultValue: z.any().optional(),
                availableOptions: z.array(z.string()).optional(),
            }),
        )
        .optional(),
});

export type UpdateCategorySchemaType = z.infer<typeof updateCategorySchema>;
