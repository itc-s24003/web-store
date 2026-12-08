import { Prisma } from "@/libs/generated/prisma/client"

type Model_CartItemUpdate = Partial<
    Prisma.CartItemGetPayload<{
        select: {
            count: true
        }
    }>
>


type Model_CartItem = Prisma.CartItemGetPayload<{
    select: {
        id: true,
        count: true,
        product: {
            select: {
                id: true,
                name: true,
                description: true,
                price: true,
                stock: true,
                isStockAccurate: true,
                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        name: true,
                        description: true,
                        langId: true
                    }
                }
            }
        }
    }
}>


type Model_StoreGroup = Prisma.StoreGetPayload<{
    select: {
        id: true,
        name: true,
        langMaps: {
            select: {
                name: true,
                langId: true
            }
        },
        cartItems: {
            select: {
                id: true,
                count: true,
                product: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        price: true,
                        stock: true,
                        isStockAccurate: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                name: true,
                                description: true,
                                langId: true
                            }
                        }
                    }
                }
            }
        }
    }
}>


type Model_Min = Prisma.CartItemGetPayload<{
    select: {
        id: true,
        count: true,
        product: {
            select: {
                name: true,
                price: true,
                langMaps: {
                    select: {
                        langId: true,
                        name: true
                    }
                }
            }
        }
    }
}>



export type models = {
    update: Model_CartItemUpdate,
    model: Model_CartItem,
    storeGroup: Model_StoreGroup,
    min: Model_Min
}