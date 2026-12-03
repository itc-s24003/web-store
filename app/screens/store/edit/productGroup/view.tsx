"use client";

import { S_Layout } from "@/app/screens/comp/layout";
import { Button } from "@/libs/element/button";
import { Package, Pencil, Plus } from "lucide-react";
import Image from "next/image";

const productGroups = [
    { name: "飲食・スイーツ", productCount: 8 },
    { name: "ワークショップ", productCount: 5 },
    { name: "オリジナルグッズ", productCount: 12 },
];

export function PageView() {
    return (
        <S_Layout title="商品グループ一覧" detail="商品管理">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 p-4 text-(--text-color)">
                <div className="flex items-end justify-between gap-3">
                    <div>
                        <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">PRODUCT GROUPS</p>
                        <h2 className="mt-1 text-2xl font-bold tracking-tight">商品グループ一覧</h2>
                    </div>
                    <span className="rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)">
                        {productGroups.length}件
                    </span>
                </div>

                <Button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-(--app-theme)/50 bg-(--container-background) p-4 font-bold text-(--app-theme)"
                >
                    <Plus size={20} aria-hidden="true" />
                    商品グループを追加
                </Button>

                <div className="grid gap-3 sm:grid-cols-2">
                    {productGroups.map((group) => (
                        <article
                            key={group.name}
                            className="flex items-center gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 shadow-sm"
                        >
                            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub)">
                                <Image
                                    src="/picture.png"
                                    alt=""
                                    fill
                                    sizes="80px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-1 items-center justify-between gap-2">
                                <div>
                                    <h3 className="font-bold">{group.name}</h3>
                                    <p className="mt-1 flex items-center gap-1 text-sm text-(--text-color-sub)">
                                        <Package size={15} aria-hidden="true" />
                                        商品 {group.productCount}点
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    aria-label={`${group.name}を編集`}
                                    className="flex shrink-0 items-center gap-1 rounded-lg border border-(--container-background-sub)/60 px-3 py-2 text-sm font-semibold text-(--text-color-sub)"
                                >
                                    <Pencil size={15} aria-hidden="true" />
                                    編集
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </S_Layout>
    )
}
