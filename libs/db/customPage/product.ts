import { db } from "../db";
import { models } from "./type";

export const model = {
    get(productId: string): Promise<models["model"][]> {
        return db.customPage.findMany({
            where: {
                components: {
                    some: {
                        OR: [
                            {
                                productId
                            },
                            {
                                productGroup: {
                                    items: {
                                        some: {
                                            productId
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            },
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
        })
    }
}