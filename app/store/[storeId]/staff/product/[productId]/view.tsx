"use client"


import { API_Client } from "@/app/api/app/client"
import { AppDB_Types } from "@/libs/db"
import { Button } from "@/libs/element/button"
import { Promise_Picker_Image } from "@/libs/element/form/picker/singleImage"
import { AppLayout } from "@/libs/element/layout"
import { useAPI } from "@/libs/element/state/useAPI"
import Image from "next/image"
import { Suspense, use, useState } from "react"
import { StoreStaffNavigation } from "../../navigation"

type Props = {
    storeId: string,
    images: Promise<AppDB_Types["image"]["model"][]>,
    product: Promise<AppDB_Types["product"]["edit"] | null>
}

export function PageView({ storeId, images, product }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail="PRODUCT EDIT" navigation={<StoreStaffNavigation storeId={storeId} />}>

            <Editor storeId={storeId} images={images} product={product} />

        </AppLayout>
    )
}




function Editor({ storeId, images, product }: Props) {
    const [data, setData] = useState(use(product));
    
    const [name, setName] = useState(data?.name ?? "");
    const [description, setDescription] = useState(data?.description ?? "");
    const [price, setPrice] = useState(data?.price ?? 0);
    const [img, setImg] = useState<AppDB_Types["image"]["model"] | null>(data?.img ?? null);

    const [showPicker, setShowPicker] = useState(false);
    if (Number.isNaN(price)) setPrice(0);



    const canSave = data && (data?.name !== name || data?.description !== description || data?.price !== price || data?.img?.id !== img?.id);
    const update = useAPI(async () => {
        if (!data) return;
        
        const res = await API_Client.store.product.update(storeId, data.id, {
            name,
            description,
            price,
            imgId: img?.id ?? null
        });

        if (res?.body.success) {
            setData({
                ...data,
                name,
                description,
                price,
                img
            });
        }
    })


    return (
        <div className="flex flex-col gap-5 rounded-lg bg-white p-5">

            <div className="flex flex-col gap-3 text-sm font-semibold text-gray-700">
                <span>商品画像</span>
                <Button
                    className="mx-auto flex size-50 items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50 transition-colors hover:bg-gray-100"
                    onClick={() => setShowPicker(true)}
                >
                    {
                        img &&
                        <Image
                            src={img.url}
                            alt={""}
                            width={100}
                            height={100}
                            className="h-full w-full object-cover"
                        />
                    }
                    {!img && <span className="font-medium text-gray-500">画像を選択</span>}
                </Button>
            </div>
            <label className="block space-y-2">
                <span className="block text-sm font-semibold text-gray-700">商品名</span>
                <input className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block space-y-2">
                <span className="block text-sm font-semibold text-gray-700">商品説明</span>
                <textarea className="min-h-32 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm leading-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" value={description} onChange={(e) => setDescription(e.target.value)} />
            </label>
            <label className="block space-y-2">
                <span className="block text-sm font-semibold text-gray-700">価格</span>
                <div className="flex max-w-sm items-center rounded-lg border border-gray-300 bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                    <span className="border-r border-gray-200 px-3 py-2.5 text-sm text-gray-500">¥</span>
                    <input className="w-full rounded-r-lg bg-transparent px-3 py-2.5 text-sm outline-none" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
                </div>
            </label>
            <div className="flex justify-end pt-5">
                <Button
                    className="min-w-24 rounded-lg px-5 py-2.5 font-semibold"
                    disabled={!canSave}
                    onClick={() => update.request()}
                >
                    保存
                </Button>
            </div>
            
            
            <Suspense>
                <Promise_Picker_Image
                    hidden={!showPicker}
                    images={images} storeId={storeId}
                    onCancel={() => setShowPicker(false)}
                    onSelectImg={(img) => setImg(img)}
                />
            </Suspense>
        </div>
    )
}