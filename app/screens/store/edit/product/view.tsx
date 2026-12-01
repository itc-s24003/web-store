"use client"

import { S_Layout } from "@/app/screens/comp/layout";
import { Button } from "@/libs/element/button";
import { Field } from "@/libs/element/field";
import { Quantity } from "@/libs/element/form/quantity";
import Image from "next/image";
import { useState } from "react";

export function PageView() {
    return (
        <S_Layout title="商品編集" detail="在庫管理">
            <Field name="在庫管理">
                <ProductStock />
                <ProductStock />
            </Field>
        </S_Layout>
    )
}




// type ProductStock_Props = {
    
// }

function ProductStock() {
    const imgUrl: string | undefined = "/picture.png";
    
    const [stock, setStock] = useState(0);
    
    
    return (
        <article className="flex flex-col gap-5 rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-2 text-(--text-color) shadow-sm sm:flex-row sm:items-center sm:gap-6 sm:p-3">
            {
                imgUrl &&
                <div className="size-20">
                    <Image
                        src={imgUrl}
                        alt="商品画像"
                        width={100}
                        height={100}
                        className="size-full rounded-lg object-cover"
                    />
                </div>
            }
            
            <div className="flex-1">
                <h3 className="text-lg font-bold">商品名</h3>
                <p className="mt-1 text-lg font-bold text-(--app-theme)">¥100</p>
            </div>

            <label className="flex flex-col gap-2 text-sm font-semibold text-(--text-color-sub)">
                在庫数
                <input
                    id="stock"
                    type="number"
                    value={stock ?? 0}
                    onChange={(e) => setStock(parseInt(e.target.value))}
                    className="h-11 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-semibold text-(--text-color) shadow-sm outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20 sm:w-28"
                />
            </label>

            <Button className="w-full rounded-lg bg-(--app-theme) px-5 py-3 font-bold text-(--app-theme-text) shadow-sm transition-opacity hover:opacity-90 sm:w-auto">
                保存
            </Button>
        </article>
    )
}