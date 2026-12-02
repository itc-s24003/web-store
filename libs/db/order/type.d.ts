import { Prisma } from "@/libs/generated/prisma/client";



type Model_OrderUpdate = Partial<
    Prisma.OrderGetPayload<{
        select: {
            isCanceled: true,
            isReceived: true,
            isReady: true
        }
    }>
>

type Model_Order = Prisma.OrderGetPayload<{
    select: {
        id: true,
        index: true,
        isCanceled: true,
        isReceived: true,
        isReady: true,
        requestedAt: true,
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
                                langId: true
                            }
                        }
                    }
                }
            }
        },
        store: {
            select: {
                id: true,
                name: true,
                langMaps: {
                    select: {
                        name: true,
                        langId: true
                    }
                }
            }
        },
        _count: {
            select: {
                cartItems: true
            }
        }
    }
}>

type Model_OrderMin = Prisma.OrderGetPayload<{
    select: {
        id: true,
        index: true,
        isCanceled: true,
        isReceived: true,
        isReady: true,
        requestedAt: true,
        
        cartItems: {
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
        orders: {
            select: {
                id: true,
                index: true,
                isCanceled: true,
                isReceived: true,
                isReady: true,
                requestedAt: true,
                cartItems: {
                    select: {
                        id: true,
                        count: true,
                        product: {
                            select: {
                                id: true,
                                name: true,
                                price: true,
                                stock: true,
                                img: {
                                    select: {
                                        url: true
                                    }
                                },
                                langMaps: {
                                    select: {
                                        name: true,
                                        langId: true
                                    }
                                }
                            }
                        }
                    }
                },
                _count: {
                    select: {
                        cartItems: true
                    }
                }
            }
        }
    }
}>



export type models = {
    update: Model_OrderUpdate,
    model: Model_Order,
    orderMin: Model_OrderMin,
    storeGroup: Model_StoreGroup
}