import { Button } from "@/libs/element/button"
import { Popup } from "@/libs/element/popup"
import { Prisma } from "@/libs/generated/prisma/client"
import Image from "next/image"
import React, { use, useState } from "react"
import { Package, Search } from "lucide-react"
import { Picker, Picker_Props } from ".."
import { genPromiseProps } from "@/libs/element/view/type.gen"

type MinModel = Prisma.ProductGetPayload<{
    select: {
        id: true,
        name: true,
        img: {
            select: {
                url: true
            }
        }
    }
}>

type Props<model extends MinModel> = {
    products: model[],
    onSelect: (product: model) => void
} & Picker_Props;

export function Picker_Product<model extends MinModel>({ title, subtitle, products, onSelect, ...props }: Props<model>) {
    return (
        <Picker title={title ?? "商品を選択"} subtitle={subtitle ?? "商品を選んでください"} {...props}>
            <div className="grid gap-3 overflow-y-auto p-4 sm:grid-cols-2 sm:p-5">
                {products.map((product) => (
                    <ProductPrev
                        key={product.id}
                        product={product}
                        onClick={() => onSelect(product)}
                    />
                ))}
            </div>
        </Picker>
    )
}



type ProductPrev_Props<model extends MinModel> = {
    product: model
} & React.JSX.IntrinsicElements["button"]

function ProductPrev<model extends MinModel>({ product, className, ...props }: ProductPrev_Props<model>) {
    return (
        <Button
            {...props}
            className={[
                className,
                "flex items-center gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-3 text-left shadow-sm transition-colors hover:border-(--app-theme)/50 hover:bg-(--app-theme)/5"
            ].join(" ")}
        >
            <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-(--container-background-sub)/30 text-(--text-color-sub)">
                {product.img?.url ? (
                    <Image
                        src={product.img.url}
                        alt=""
                        width={80}
                        height={80}
                        className="size-full object-cover"
                    />
                ) : (
                    <Package aria-hidden="true" className="size-8" />
                )}
            </div>
            <div className="flex-1">
                <h3 className="truncate font-semibold">{product.name}</h3>
            </div>
        </Button>
    )
}





type Promise_Picker_Product_Props<model extends MinModel> = genPromiseProps<Props<model>, "products">

export function Promise_Picker_Product<model extends MinModel>({ products, ...props }: Promise_Picker_Product_Props<model>) {
    const [data, setData] = useState(use(products));


    const [showProductSearch, setShowProductSearch] = useState(false);
    const [productId, setProductId] = useState<string>("");
    
    return (
        <>
            <Picker_Product
                products={data}
                navigation={(cb) => (
                        <div>
                            {cb}
                            <Button onClick={() => setShowProductSearch(true)}>
                                <Search />
                            </Button>
                        </div>
                    )
                }
                {...props}
            />
            <Picker title="商品を検索" hidden={!showProductSearch} onCancel={() => setShowProductSearch(false)}>
                <div className="p-3">
                    <input
                        type="text"
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                        placeholder="商品IDを入力"
                        className="h-11 w-full rounded-xl border border-(--container-background-sub)/50 bg-(--background) px-3 text-(--text-color) outline-none transition-colors placeholder:text-(--text-color-sub) focus:border-(--app-theme)"
                    />
                    <div>

                    </div>
                </div>
            </Picker>
        </>
    )
}