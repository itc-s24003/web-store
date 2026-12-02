import { Prisma } from "@/libs/generated/prisma/client";
import { db } from "../db";
import { models } from "./type";
import { cacheTag } from "next/cache";

type Order_Filter = Partial<
    Prisma.OrderGetPayload<{
        select: {
            isCanceled: true,
            isReady: true,
            isReceived: true
        }
    }>
>


export async function add(email: string, storeId: string, cartItemIds: string[]) {
    return await db.$transaction(async tx => {
        const order = await tx.order.create({
            data: {
                store: {
                    connect: {
                        id: storeId
                    }
                },
                user: {
                    connect: {
                        email
                    }
                },
                cartItems: {
                    connect: cartItemIds.map(id => ({
                        id,
                        user: {
                            email
                        },
                        storeId,
                        orderId: null
                    }))
                }
            },
            select: {
                id: true,
                cartItems: {
                    select: {
                        product: {
                            select: {
                                id: true
                            }
                        },
                        count: true
                    }
                },
                _count: {
                    select: {
                        cartItems: true
                    }
                }
            }
        });

        if (order._count.cartItems === 0) throw new Error("カートに商品が存在しません");
        if (order._count.cartItems !== cartItemIds.length) throw new Error("カートに存在しない商品が含まれています");

        for (const item of order.cartItems) {
            const product = await tx.product.update({
                where: {
                    id: item.product.id,
                    stock: {
                        gte: item.count
                    }
                },
                data: {
                    stock: {
                        decrement: item.count
                    }
                },
                select: {
                    stock: true
                }
            });
            if (product.stock < 0) throw new Error("商品の在庫を0未満にすることはできません")
        }

        return order.id;
    })
}



export async function update(email: string, id: string, data: models["update"]) {
    return db.order.update({
        where: {
            id,
            user: {
                email
            }
        },
        data,
        select: {
            isCanceled: true,
            isReceived: true,
            isReady: true
        }
    })
}



export async function cancel(email: string, id: string) {
    return await db.order.update({
        where: {
            id,
            user: {
                email
            },
            isCanceled: false,
            isReceived: false,
            isReady: false
        },
        data: {
            isCanceled: true
        },
        select: {
            isCanceled: true
        }
    })
}




export const storeGroup = {
    get(email: string, filter: Order_Filter): Promise<models["storeGroup"][]> {
        return db.store.findMany({
            where: {
                orders: {
                    some: {
                        user: {
                            email
                        },
                        ...filter
                    }
                }
            },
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
        })
    }
}



export const model = {
    get(email: string, filter: Order_Filter): Promise<models["model"][]> {
        return db.order.findMany({
            where: {
                user: {
                    email
                },
                ...filter
            },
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
        })
    },
    async getCache(email: string, filter: Order_Filter) {
        "use cache";
        cacheTag(...genCacheTag(email));


        return model.get(email, filter);
    }
}



function genCacheTag(email?: string) {
    return email ? ["db-order", `db-order_email-${email}`] : ["db-order"];
}



export async function getAll(email: string, storeId: string, filter: Order_Filter): Promise<models["model"][]> {
    return db.order.findMany({
        where: {
            user: {
                email
            },
            storeId,
            ...filter
        },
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
        },
        orderBy: {
            requestedAt: "asc"
        }
    })
}



export async function get(email: string, id: string): Promise<models["model"] | null> {
    return db.order.findFirst({
        where: {
            id,
            user: {
                email
            }
        },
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
    })
}