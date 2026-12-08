import { db } from "../db"
import { models } from "./type"

export const edit = {
    get(storeId: string, productGroupId: string): Promise<models["edit"] | null> {
        return db.productGroup.findUnique({
            where: {
                id: productGroupId,
                storeId
            },
            select: {
                id: true,
                name: true,
                showTop: true,

                img: {
                    select: {
                        id: true,
                        url: true
                    }
                },

                langMaps: {
                    select: {
                        id: true,
                        name: true,
                        langId: true
                    }
                },

                items: {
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
                }
            }
        })
    }
}


export const min = {
    gets(storeId: string): Promise<models["min"][]> {
        return db.productGroup.findMany({
            where: {
                storeId
            },
            select: {
                id: true,
                name: true,

                img: {
                    select: {
                        url: true
                    }
                },

                _count: {
                    select: {
                        items: true
                    }
                }
            }
        })
    }
}