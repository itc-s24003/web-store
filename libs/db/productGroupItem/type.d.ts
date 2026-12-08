import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.ProductGroupItemGetPayload<{
    select: {
        id: true,
        product: {
            select: {
                id: true,
                name: true,

                img: {
                    select: {
                        url: true
                    }
                }
            }
        }
    }
}>



export type models = {
    model: Model,
}