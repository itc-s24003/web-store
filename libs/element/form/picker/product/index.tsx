import { Button } from "@/libs/element/button"
import { Popup } from "@/libs/element/popup"
import { Prisma } from "@/libs/generated/prisma/client"
import Image from "next/image"
import React from "react"
import { Package } from "lucide-react"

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
    onSelect: (product: model) => void,
    onCancel?: () => void,
    hidden?: boolean
}

export function Picker_Product<model extends MinModel>({ products, onSelect, onCancel, hidden }: Props<model>) {
    return (
        <Popup
            hidden={hidden}
        >
            <section className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) text-(--text-color) shadow-2xl">
                <header className="flex items-start justify-between gap-4 border-b border-(--container-background-sub)/50 px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-lg font-bold sm:text-xl">商品を選択</h2>
                        <p className="mt-1 text-sm text-(--text-color-sub)">追加する商品を選んでください</p>
                    </div>
                    <Button
                        onClick={onCancel}
                        className="shrink-0 rounded-lg border border-(--container-background-sub)/60 px-4 py-2 text-sm font-semibold text-(--text-color-sub) transition-colors hover:bg-(--background)"
                    >
                        キャンセル
                    </Button>
                </header>
                <div className="grid gap-3 overflow-y-auto p-4 sm:grid-cols-2 sm:p-5">
                    {products.map((product) => (
                        <ProductPrev
                            key={product.id}
                            product={product}
                            onClick={() => onSelect(product)}
                        />
                    ))}
                </div>
            </section>
        </Popup>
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