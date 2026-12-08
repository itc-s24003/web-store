"use client";



import { AppLayout } from "@/libs/element/layout";
import { Button } from "@/libs/element/button";
import { Package, Pencil, Plus } from "lucide-react";
import Image from "next/image";
import { AppDB_Types } from "@/libs/db";
import { Suspense, use } from "react";
import Link from "next/link";
import { StoreStaffNavigation } from "../navigation";



type Props = {
    storeId: string,
    productGroups: Promise<AppDB_Types["productGroup"]["min"][]>
}


export function PageView({ storeId, productGroups }: Props) {
    return (
        <AppLayout title={""} detail={""} navigation={<StoreStaffNavigation storeId={storeId} />}>
            <Suspense>
                <Editor storeId={storeId} productGroups={productGroups} />
            </Suspense>
        </AppLayout>
    )
}



function Editor({ storeId, productGroups }: Props) {
    const data = use(productGroups);




    return (
        !data ? null :
        <div className="mx-auto flex flex-col gap-5 p-4">
            <div className="flex items-end justify-between gap-3">
                <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">PRODUCT GROUPS</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">商品グループ一覧</h2>
                </div>
                <span className="rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)">
                    {data.length}件
                </span>
            </div>

            <Button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-(--app-theme)/50 bg-(--container-background) p-4 font-bold text-(--app-theme)"
            >
                <Plus size={20} />
                商品グループを追加
            </Button>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.map((group) => (
                    <ProductGroupCard key={group.id} storeId={storeId} productGroup={group} />
                ))}
            </div>
        </div>
    )
}






type ProductGroupCart_Props = {
    storeId: string,
    productGroup: AppDB_Types["productGroup"]["min"]
}

function ProductGroupCard({ storeId, productGroup }: ProductGroupCart_Props) {
    return (
        <article className="flex items-center gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 shadow-sm">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub)">
                {
                    productGroup.img &&
                    <Image
                        src={productGroup.img.url}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                    />
                }
            </div>
            <div className="flex flex-1 justify-between gap-2">
                <div>
                    <h3 className="font-bold">{productGroup.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-(--text-color-sub)">
                        <Package size={15} aria-hidden="true" />
                        商品 {productGroup._count.items}点
                    </p>
                </div>

                <Link
                    href={`/store/${storeId}/staff/productGroup/${productGroup.id}`}
                    className="flex shrink-0 items-center gap-1 rounded-lg border border-(--container-background-sub)/60 px-3 py-2 text-sm font-semibold text-(--text-color-sub)"
                >
                    <Pencil size={15} aria-hidden="true" />
                    編集
                </Link>
            </div>
        </article>
    );
}