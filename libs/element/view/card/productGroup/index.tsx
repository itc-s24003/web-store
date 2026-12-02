import { AppDB_Types } from "@/libs/db"
import Image from "next/image"

type View_Props = {
    productGroup: AppDB_Types["productGroup"]["model"]
    className?: string
}

export function View_Card_ProductGroup({ productGroup, className }: View_Props) {
    return (
        <div className={["flex items-center gap-4 rounded-lg border border-black/10 bg-(--background) p-3 shadow-sm", className].join(" ")}>
            <div className="size-30 shrink-0 overflow-hidden rounded-md bg-black/5">
                {productGroup.img && <Image src={productGroup.img.url} alt={productGroup.name} width={100} height={100} className="aspect-square h-full w-full object-cover" />}
            </div>
            <div>
                <h2 className="text-lg font-semibold leading-snug">{productGroup.name}</h2>
            </div>
        </div>
    )
}