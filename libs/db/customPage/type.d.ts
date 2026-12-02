import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.CustomPageGetPayload<{
    select: {
        id: true,
        title: true,
        description: true,
        img: {
            select: {
                url: true
            }
        }
    }
}>


export type models = {
    model: Model
}