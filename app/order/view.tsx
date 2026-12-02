"use client"


import { AppDB_Types } from "@/libs/db";
import { AppLayout, AppView } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper"
import { AppNavigation, Navigation } from "@/libs/element/layout/navigation";
import { useAPI } from "@/libs/element/state/useAPI";
import { CheckCircle2, Clock3, LoaderCircle, PackageCheck, Store } from "lucide-react";
import Image from "next/image";
import { API_Client } from "../api/app/client";
import { Suspense, use, useEffect, useState } from "react";
import Link from "next/link";
import { useServiceWorker } from "@/libs/element/state/useServiceWorker";
import { Button } from "@/libs/element/button";
import { View_Header } from "@/libs/element/view/header";
import { genPromiseProps } from "@/libs/element/view/type.gen";
import { Styles } from "@/libs/element/style/style";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";

type PageView_Props = {
    orders: Promise<AppDB_Types["order"]["model"][]>
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ orders, ...base }: PageView_Props) {
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"ORDER"} navigation={<AppNavigation />}>
            <Suspense fallback={<Loading />}>
                <Orders orders={orders} />
            </Suspense>
        </AppLayout>
    )
}




type Orders_Props = {
    orders: Promise<AppDB_Types["order"]["model"][]>
}

function Orders({ orders }: Orders_Props) {
    const data = use(orders);
    
    return (
        <div className="grid gap-3 lg:grid-cols-2">
            {
                data.map((order) => (
                    <Order key={order.id} order={order} />
                ))
            }
        </div>
    )
}




type Order_Props = {
    order: AppDB_Types["order"]["model"]
}

function Order({ order }: Order_Props) {
    const totalPrice = order.cartItems.reduce((acc, item) => acc + item.product.price * item.count, 0);
    
    return (
        <article
            className="flex flex-col gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-4 shadow-sm"
        >
            <div className="flex items-start justify-between gap-3 border-b border-(--container-background-sub)/60 pb-3">
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold leading-tight text-(--text-color)">
                        #{order.index}
                    </h3>
                    <Link href={`/store/${order.store.id}`} className="inline-flex items-center gap-1.5 font-bold text-(--text-color-sub) transition-colors hover:text-(--app-theme)">
                        <Store className="size-4" /> {order.store.name}
                    </Link>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                    <p className="text-right text-xs text-(--text-color-sub)">
                        {new Date(order.requestedAt).toLocaleString()}
                    </p>
                    <div className="text-lg font-bold">
                        <Price>{totalPrice}</Price>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                {
                    order.cartItems.map((item, i) => (
                        <CartItem key={i} cartItem={item} />
                    ))
                }
            </div>
        </article>
    )
}



type CartItem_Props = {
    cartItem: AppDB_Types["cartItem"]["model"]
}

function CartItem({ cartItem }: CartItem_Props) {
    return (
        <article
            className="flex gap-3 rounded-2xl border border-(--container-background-sub)/60 p-3"
        >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub)">
                {
                    cartItem.product.img &&
                    <Image
                        src={cartItem.product.img?.url}
                        alt={cartItem.product.name}
                        width={100}
                        height={100}
                        className="object-cover size-full"
                    />
                }
            </div>
            <div className="flex flex-1 items-center justify-between gap-3">
                <div>
                    <h3 className="font-bold">{cartItem.product.name}</h3>
                    <p className="mt-1 text-sm text-(--text-color-sub)">数量：{cartItem.count}点</p>
                </div>
                <p className="shrink-0 font-bold text-(--app-theme)">
                    ¥{cartItem.product.price * cartItem.count}
                </p>
            </div>
        </article>
    )
}