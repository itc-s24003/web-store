"use client"


import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { Field } from "@/libs/element/field";
import { Quantity } from "@/libs/element/form/quantity";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";
import { useAPI } from "@/libs/element/state/useAPI";
import { View_Card_ProductGroup } from "@/libs/element/view/card/productGroup";
import { ShoppingBag, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use, useState } from "react";

type Props = {
    product: Promise<AppDB_Types["product"]["detail"] | null>,
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>,
    customPages: Promise<AppDB_Types["customPage"]["model"][]>,
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ product, productGroups, customPages, ...base }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail={"product detail"} toast navigation={<AppNavigation />}>

            <div className="flex flex-col gap-6">
                <Suspense fallback={<Loading />}>
                    <PV product={product} />
                </Suspense>
                <Suspense fallback={<Loading />}>
                    <Field name={"関連商品グループ"}>
                        <div className="grid gap-2 p-2 md:grid-cols-2">
                            <PGs productGroups={productGroups} />
                        </div>
                    </Field>
                </Suspense>
                <Suspense fallback={<Loading />}>
                    <Field name={"関連ページ"}>
                        <div className="grid gap-2 p-2 md:grid-cols-2">
                            <CPs customPages={customPages} />
                        </div>
                    </Field>
                </Suspense>
            </div>
        </AppLayout>
    )
}


type PV_Props = {
    product: Promise<AppDB_Types["product"]["detail"] | null>
}


function PV({ product }: PV_Props) {
    const data = use(product);

    const [quantity, setQuantity] = useState(1);
    const totalPrice = data ? data.price * quantity : 0;

    const [requestError, setRequestError] = useState(false);
    const add = useAPI(async () => {
        if (!data) return;
        
        const res = await API_Client.cartItem.add(data.store.id, data.id, quantity);
        setRequestError(!res?.body.success);
    })
    
    

    return (
        !data ? <div>商品が見つかりません</div> :
        <section className="overflow-hidden rounded-3xl border border-(--container-background-sub)/50 bg-(--container-background) text-(--text-color) shadow-lg shadow-(--app-theme-sub)/10">
            <div className="flex flex-col lg:flex-row">
                {data.img && (
                    <div className="relative h-75 overflow-hidden bg-(--container-background-sub) sm:h-90 md:h-[560px]">
                        <Image
                            src={data.img.url}
                            width={900}
                            height={700}
                            priority
                            alt="商品イメージ"
                            className="size-full object-contain"
                        />
                    </div>
                )}

                <div className="flex flex-col p-5 sm:p-8 md:p-9 flex-1">
                    <Link
                        href={`/store/${data.store.id}`}
                        className="flex w-fit items-center gap-2 rounded-full border border-(--container-background-sub)/40 bg-(--background) px-3 py-2 text-sm font-bold text-(--text-color-sub) transition-colors hover:border-(--app-theme)/30 hover:text-(--app-theme)"
                    >
                        <Store size={18} />
                        <span>{data.store.name}</span>
                    </Link>

                    <div className="mt-5">
                        <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">PRODUCT</p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{data.name}</h2>
                    </div>

                    <p className="mt-4 leading-7 text-(--text-color-sub)">
                        {data.description}
                    </p>

                    <div className="mt-6 flex items-end border-t border-(--container-background-sub)/40 pt-5">
                        <Price className="text-4xl font-bold text-(--app-theme)">{data.price}</Price>
                    </div>

                    <div className="mt-auto">
                        <div className="mb-3 flex items-center justify-between lg:justify-end gap-3">
                            <span className="text-md font-bold">数量</span>
                            <Quantity value={quantity} min={1} max={data.stock} onChange={setQuantity} />
                        </div>
                        <div className="mt-4 flex flex-col lg:flex-row gap-3">
                            <div className="flex lg:flex-col items-center justify-start justify-center rounded-xl border border-(--container-background-sub)/40 p-2 lg:p-3">
                                <p className="text-md font-bold text-(--text-color-sub)">合計</p>
                                <Price className="mt-1 text-lg font-bold text-(--app-theme)">{totalPrice}</Price>
                            </div>
                            <Button
                                className="flex-1 flex w-full items-center justify-center gap-2 rounded-xl bg-(--app-theme) px-5 py-4 font-bold text-(--app-theme-text) shadow-sm hover:opacity-90"
                                disabled={add.waiting}
                                onClick={() => add.request()}
                            >
                                <ShoppingBag size={21} />
                                {
                                    add.waiting ? "追加中..." : requestError ? "エラーが発生しました" : "カートに追加"
                                }
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}







type PGs_Props = {
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>
}

function PGs({ productGroups }: PGs_Props) {
    const data = use(productGroups);

    return (
        <>
            {
                data.map((item, i) => (
                    <Link key={i} href={`/productGroup/${item.id}`}>
                        <View_Card_ProductGroup productGroup={item}/>
                    </Link>
                ))
            }
        </>
    )
}





function CPs({ customPages }: { customPages: Promise<AppDB_Types["customPage"]["model"][]> }) {
    const data = use(customPages);

    return (
        <>
            {
                data.map((item, i) => (
                    <Link key={i} href={`/customPage/${item.id}`} className="flex items-center gap-4 rounded-lg border border-black/10 bg-(--background) p-3 shadow-sm">
                    </Link>
                ))
            }
        </>
    )
}
