"use client";

import Image from "next/image";
import { S_Layout } from "../../comp/layout";
import { S_Navigation } from "../../comp/navigation";
import { Price } from "@/libs/element/price";
import { ShoppingBag, Store } from "lucide-react";
import Link from "next/link";
import { Button } from "@/libs/element/button";
import { Quantity } from "@/libs/element/form/quantity";
import { useState } from "react";

export function PageView() {
    const imgUrl: string | undefined = "/picture.png";

    const [quantity, setQuantity] = useState(0);

    return (
        <S_Layout title={"ガイカレまつり"} detail={"product detail"} toast navigation={<S_Navigation />}>
            <div className="mx-auto w-full max-w-6xl p-4 pb-24 sm:p-6 md:p-8 md:pb-8">
                <section className="overflow-hidden rounded-3xl border border-(--container-background-sub)/50 bg-(--container-background) text-(--text-color) shadow-lg shadow-(--app-theme-sub)/10">
                    <div className="grid md:grid-cols-[1.12fr_0.88fr]">
                        {imgUrl && (
                            <div className="relative h-72 overflow-hidden bg-(--container-background-sub) sm:h-96 md:h-[560px]">
                                <Image
                                    src={imgUrl}
                                    width={900}
                                    height={700}
                                    priority
                                    alt="商品イメージ"
                                    className="size-full object-cover"
                                />
                            </div>
                        )}

                        <div className="flex flex-col p-5 sm:p-8 md:p-9">
                            <Link
                                href="/store"
                                className="flex w-fit items-center gap-2 rounded-full border border-(--container-background-sub)/40 bg-(--background) px-3 py-2 text-sm font-bold text-(--text-color-sub) transition-colors hover:border-(--app-theme)/30 hover:text-(--app-theme)"
                            >
                                <Store size={18} />
                                <span>店舗名</span>
                            </Link>

                            <div className="mt-5">
                                <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">PRODUCT</p>
                                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">商品名</h2>
                            </div>

                            <p className="mt-4 leading-7 text-(--text-color-sub)">
                                商品の詳しい説明や特徴、おすすめポイントが入ります。
                                注文前に確認できる、読みやすい商品情報を表示します。
                            </p>

                            <div className="mt-6 flex items-end border-t border-(--container-background-sub)/40 pt-5">
                                <Price className="text-4xl font-bold text-(--app-theme)">100</Price>
                            </div>

                            <div className="mt-auto pt-8">
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-sm font-bold">数量</span>
                                    <Quantity value={quantity} onChange={setQuantity} />
                                </div>
                                <div className="mt-4 grid grid-cols-[7rem_1fr] gap-3">
                                    <div className="flex flex-col justify-center rounded-xl border border-(--container-background-sub)/40 px-4 py-3">
                                        <p className="text-xs font-bold text-(--text-color-sub)">合計</p>
                                        <Price className="mt-1 text-lg font-bold text-(--app-theme)">100</Price>
                                    </div>
                                    <Button className="flex-1 flex w-full items-center justify-center gap-2 rounded-xl bg-(--app-theme) px-5 py-4 font-bold text-(--app-theme-text) shadow-sm hover:opacity-90">
                                        <ShoppingBag size={21} />
                                        カートに追加
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div>
                    
                </div>
            </div>
        </S_Layout>
    )
}