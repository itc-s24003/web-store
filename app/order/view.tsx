"use client"


import { AppDB_Types } from "@/libs/db";
import { AppView } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper"
import { Navigation } from "@/libs/element/layout/navigation";
import { useAPI } from "@/libs/element/state/useAPI";
import { CheckCircle2, Clock3, LoaderCircle, PackageCheck } from "lucide-react";
import Image from "next/image";
import { API_Client } from "../api/app/client";
import { Suspense, use, useEffect, useState } from "react";
import Link from "next/link";
import { useServiceWorker } from "@/libs/element/state/useServiceWorker";
import { Button } from "@/libs/element/button";
import { View_Header } from "@/libs/element/view/header";
import { genPromiseProps } from "@/libs/element/view/type.gen";
import { Styles } from "@/libs/element/style/style";

type PageView_Props = {
    orders: Promise<AppDB_Types["order"]["model"][]>
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ orders, ...base }: PageView_Props) {



    // const serviceWorker = useServiceWorker();
    // useEffect(() => {
    //     const dataQueue = serviceWorker.dataQueue;
    //     if (dataQueue.length === 0) return;
    //     const requireUpdate = serviceWorker.dataQueue.some((data) => data.type === "update" && data.data.target === "order");
    //     if (requireUpdate) get.request();
    //     serviceWorker.clearQueue();
    // }, [serviceWorker, get])
    
    
    
    return (
        <AppView>
            <View_Header {...base} />
            <ContentWrapper>
                <Content>
                    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-5">
                        <div className="flex items-end justify-between px-1">
                            <div>
                                <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">ORDER HISTORY</p>
                                <h1 className="mt-1 text-2xl font-bold tracking-tight text-(--text-color)">注文履歴</h1>
                            </div>
                            <span className="rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)">
                                {orders?.length}件
                            </span>
                        </div>
                        {
                            orders?.map((order) => (
                                <OrderView key={order.id} order={order} onCancel={() => {
                                    // setOrders((prev) => prev.filter((o) => o.id !== order.id));
                                }} />
                            ))
                        }
                    </div>
                </Content>
                <Navigation />
            </ContentWrapper>
        </AppView>
    )
}



type View_Props = {
    orders?: AppDB_Types["order"]["model"][]
}

function View({ orders }: View_Props) {
    const isLoading = orders === undefined;
    
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-5">
        <div className="flex items-end justify-between px-1">
            <div>
                <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">ORDER HISTORY</p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-(--text-color)">注文履歴</h1>
            </div>
            <span
                className={[
                    isLoading ? `${Styles.loadingText} bg-(--background-sub)` : "",
                    "rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)",
                ].join(" ")}
            >
                {orders?.length}件
            </span>
        </div>
        <div>
            {
                isLoading ? 
                <>
                    <OrderView order={undefined} />
                </> :
                orders.map((order) => (
                    <OrderView key={order.id} order={order} onCancel={() => {
                        // setOrders((prev) => prev.filter((o) => o.id !== order.id));
                    }} />
                ))
            }
        </div>
        {
        }
    </div>
}




function PromiseOrderViews({ orders }: { orders: Promise<AppDB_Types["order"]["model"][]> }) {
    const data = use(orders);
    
    return (
        <>
            {
                data?.map((order) => (
                    <OrderView key={order.id} order={order} onCancel={() => { }} />
                ))
            }
        </>
    )
}



type OrderView_Props = {
    order?: AppDB_Types["order"]["model"],
    // onCancel?: () => void
}

function OrderView({ order }: OrderView_Props) {
    const isLoading = order === undefined;
    
    
    // const cancel = useAPI(async () => {
    //     if (!order) return;
    //     const res = await API_Client.order.cancel(order.id);
    //     if (res?.body.success) onCancel?.();
    // })
    
    
    const total = order?.cartItems.reduce((acc, item) => acc + (item.product.price * item.count), 0) ?? 0;
    const status = order?.isReceived
        ? { label: "受け取り済み", icon: <CheckCircle2 size={15} />, className: "bg-(--success)/12 text-(--success)" }
        : order?.isReady
            ? { label: "準備完了", icon: <PackageCheck size={15} />, className: "bg-(--app-theme)/12 text-(--app-theme)" }
            : { label: "準備中", icon: <Clock3 size={15} />, className: "bg-(--app-theme-sub)/10 text-(--app-theme-sub)" };

    return (
        <div className="block overflow-hidden rounded-2xl border border-(--container-background-sub)/70 bg-(--container-background) shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3 border-b border-(--container-background-sub)/60 px-4 py-4 sm:px-5">
                <div>
                    <p className="text-xs font-semibold tracking-wider text-(--text-color-sub)">ORDER</p>
                    <h2 className="mt-0.5 text-xl font-bold text-(--text-color)">#{order?.index}</h2>
                    <Link href={`/store/${order?.store.id}`} className="text-blue-500" >
                        店舗ページ
                    </Link>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${status.className}`}>
                    {status.icon}
                    {status.label}
                </span>
            </div>
            <div className="grid grid-cols-2 gap-3 px-4 py-3 text-sm sm:px-5">
                <div>
                    <p className="text-xs text-(--text-color-sub)">注文日時</p>
                    <time dateTime={new Date(order.requestedAt).toISOString()} className="mt-0.5 block font-medium text-(--text-color)">
                        {new Date(order.requestedAt).toLocaleString()}
                    </time>
                </div>
                <div className="text-right">
                    <p className="text-xs text-(--text-color-sub)">合計金額</p>
                    <p className="mt-0.5 text-lg font-bold text-(--app-theme)">¥{total.toLocaleString()}</p>
                </div>
            </div>
            <div className="flex flex-col gap-2 bg-(--background) px-4 py-3 sm:px-5">
                <Button
                    className="w-full p-2 rounded-xl bg-(--app-theme) text-(--app-theme-text)"
                    onClick={() => cancel.request()}
                >
                    {
                        cancel.waiting ? (
                            <LoaderCircle size={15} strokeWidth={1.5} className="animate-spin text-(--app-theme-sub)/60" />
                        ) : (
                            "キャンセル"
                        )
                    }
                </Button>
            </div>
            <div className="flex flex-col gap-2 bg-(--background) px-4 py-3 sm:px-5">
                {
                    order.cartItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 rounded-xl bg-(--container-background) p-2.5">
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-(--container-background-sub)">
                                <Image src={item.product.img?.url ?? "/picture.png"} alt={item.product.name} fill sizes="56px" className="object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-bold text-(--text-color)">{item.product.name}</p>
                                <p className="mt-1 text-sm text-(--text-color-sub)">数量 {item.count}</p>
                            </div>
                            <p className="text-sm font-semibold text-(--text-color)">¥{(item.product.price * item.count).toLocaleString()}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}