"use client"


import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout, AppView } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper";
import { AppNavigation, Navigation } from "@/libs/element/layout/navigation";
import { useAPI } from "@/libs/element/state/useAPI";
import { ArrowBigDown, BellRing, LoaderCircle, Minus, Plus, ReceiptText, ShoppingCart, Trash, X } from "lucide-react";
import { API_Client } from "../api/app/client";
import { Suspense, use, useEffect, useState } from "react";
import Image from "next/image";
import { useWebPush } from "@/libs/element/state/useWebPush";
import { useAPI_UserDetailMin } from "@/libs/element/state/appAPI/userAPI_UserDetailMin";
import { Popup } from "@/libs/element/popup";
import { genPromiseProps } from "@/libs/element/view/type.gen";
import { View_Header } from "@/libs/element/view/header";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { Price } from "@/libs/element/price";
import { Loading } from "@/libs/element/loading";
import { Quantity } from "@/libs/element/form/quantity";
import Link from "next/link";

type Props = {
    storeCarts: Promise<AppDB_Types["cartItem"]["storeGroup"][]>
}


export function PageView({ storeCarts }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail={"cart"} toast navigation={<AppNavigation />}>
            <Suspense fallback={<Loading />}>
                <div className="grid lg:grid-cols-2 gap-3">
                    <SCs storeCarts={storeCarts} />
                </div>
            </Suspense>
        </AppLayout>
    )
}



function SCs({ storeCarts }: Props) {
    const [data, setData] = useState(use(storeCarts));

    return (
        <>
            {
                data.map((storeCart) => (
                    <StoreCart key={storeCart.id} storeCart={storeCart} onUpdate={(cart) => {
                        const newData = cart ? data.map(c => c.id === cart.id ? cart : c) : data.filter(c => c.id !== storeCart.id);
                        setData(newData);
                    }} />
                ))
            }
        </>
    )
}





type StoreCart_Props = {
    storeCart: AppDB_Types["cartItem"]["storeGroup"],
    onUpdate: (cart?: AppDB_Types["cartItem"]["storeGroup"]) => void
}



function StoreCart({ storeCart, onUpdate }: StoreCart_Props) {
    const totalPrice = storeCart.cartItems.reduce((acc, item) => acc + (item.product.price * item.count), 0);
    
    const add = useAPI(async () => {
        const cartItems = storeCart.cartItems.filter(item => item.count <= item.product.stock);
        const res = await API_Client.order.add(storeCart.id, cartItems.map(item => item.id));
        if (res?.body.success) {

        }
    })
    
    
    
    
    return (
        <section className="overflow-hidden rounded-2xl border border-(--container-background-sub)/70 bg-(--container-background) text-(--text-color) shadow-sm">
            <div className="flex items-center justify-between border-b border-(--container-background-sub)/50 px-4 py-3 sm:px-5">
                <Link href={`/store/${storeCart.id}`} className="font-bold">
                    {storeCart.name}
                </Link>
                <div className="flex items-center gap-1.5 rounded-full bg-(--container-background) px-3 py-1.5 text-sm font-semibold text-(--text-color-sub)">
                    <ShoppingBag size={17} />
                    <span>{storeCart.cartItems.length}</span>
                </div>
            </div>
            <div className="flex flex-col gap-3 p-3 sm:p-4">
                <div>
                    <div className="flex items-center justify-between rounded-xl bg-(--background) px-4 py-3">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-(--text-color-sub)">合計金額</span>
                        </div>
                        <Price className="font-bold text-(--app-theme)">{totalPrice}</Price>
                    </div>
                    <div>
                        {
                            storeCart.cartItems.map((item) => (
                                <CartItem
                                    disabled={add.waiting}
                                    key={item.id}
                                    cartItem={item}
                                    onUpdate={(newItem) => {
                                        const newCartItems = newItem ? storeCart.cartItems.map(i => i.id === newItem.id ? newItem : i) : storeCart.cartItems.filter(i => i.id !== item.id);
                                        onUpdate(newCartItems.length === 0 ? undefined : { ...storeCart, cartItems: newCartItems });
                                    }}
                                />
                            ))
                        }
                    </div>
                    <Button className="w-full rounded-xl bg-(--app-theme) py-3 font-bold text-(--app-theme-text) transition-opacity hover:opacity-90">
                        注文を確定する
                    </Button>
                </div>
            </div>
        </section>
    )
}






type CartItem_Props = {
    cartItem: AppDB_Types["cartItem"]["model"],
    onUpdate: (cartItem?: AppDB_Types["cartItem"]["model"]) => void,
    disabled?: boolean
}

function CartItem({ cartItem, onUpdate, disabled = false }: CartItem_Props) {

    const [quantity, setQuantity] = useState(cartItem.count);

    const update = useAPI(async (count: number) => {
        const res = await API_Client.cartItem.update(cartItem.id, count);
        if (!res?.body.success) {
            setQuantity(cartItem.count);
        } else {
            setQuantity(count);
            onUpdate(count === 0 ? undefined : { ...cartItem, count });
        }
    })


    useEffect(() => {
        if (quantity === cartItem.count) return;
        const timer = setTimeout(() => {
            update.request(quantity);
        }, 500);

        return () => clearTimeout(timer);
    }, [quantity, update, cartItem]);
    
    
    
    
    
    

    return (
        <article className="flex gap-3 rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-3">
            <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub) sm:size-28">
                <div className="size-full bg-[url('/picture.png')] bg-cover bg-center" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="truncate font-bold">{cartItem.product.name}</h4>
                        <p className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">{cartItem.product.description}</p>
                    </div>
                    <Button
                        disabled={disabled || update.waiting}
                        aria-label="商品を削除"
                        className="rounded-full p-2 text-(--text-color-sub) hover:bg-(--error)/10 hover:text-(--error) shrink-0 size-fit"
                    >
                        <Trash size={17} />
                    </Button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center">
                        <Price className="text-lg font-bold text-(--app-theme)">100</Price>
                        <p className="text-sm text-(--text-color-sub)">/1点</p>
                    </div>
                    <span>
                        <p className={[
                            update.waiting ? "opacity-100" : "opacity-0",
                        ].join(" ")}>保存中</p>
                        <Quantity value={quantity} onChange={setQuantity} disabled={disabled || update.waiting}/>
                    </span>
                </div>
            </div>
        </article>
    )
}