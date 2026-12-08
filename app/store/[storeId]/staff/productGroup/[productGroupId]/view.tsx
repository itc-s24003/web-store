"use client"

import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { Picker_Product, Promise_Picker_Product } from "@/libs/element/form/picker/product";
import { Promise_Picker_Image } from "@/libs/element/form/picker/singleImage";
import { AppLayout } from "@/libs/element/layout";
import { Loading } from "@/libs/element/loading";
import { useAPI } from "@/libs/element/state/useAPI";
import { X } from "lucide-react";
import Image from "next/image";
import { Suspense, use, useState } from "react";
import { StoreStaffNavigation } from "../../navigation";




type Props = {
    storeId: string,
    productGroup: Promise<AppDB_Types["productGroup"]["edit"] | null>,
    images: Promise<AppDB_Types["image"]["model"][]>,
    products: Promise<AppDB_Types["product"]["model"][]>
}

export function PageView({ storeId, productGroup, images, products }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail="PRODUCT GROUP EDIT" navigation={<StoreStaffNavigation storeId={storeId} />}>
            <Suspense fallback={<Loading />}>
                <Editor storeId={storeId} productGroup={productGroup} images={images} products={products} />
            </Suspense>
        </AppLayout>
    )

}


export function Editor({ storeId, productGroup, images, products }: Props) {
    const [data, setData] = useState(use(productGroup));

    const [name, setName] = useState(data?.name ?? "");
    const [img, setImg] = useState<AppDB_Types["image"]["model"] | null>(data?.img ?? null);
    const [productGroupItems, setProductGroupItems] = useState<AppDB_Types["productGroupItem"]["model"][]>(data?.items ?? []);


    const canSave = name !== data?.name || img?.id !== data?.img?.id;


    const update = useAPI(async () => {
        if (!data) return;
        const res = await API_Client.store.productGroup.update(storeId, data.id, {
            name,
            imgId: img?.id ?? null
        })
        if (res?.body.success) {
            setData({
                ...data,
                name,
                img: img ?? null
            })
        }
    })
    
    
    
    
    const add = useAPI(async (productId: string) => {
        if (!data) return;
        const res = await API_Client.store.productGroup.productGroupItem.add(storeId, data.id, productId);
        if (res?.body.success) {
            const item = res.body.data;
            setProductGroupItems((prev) => [...prev, item]);
        }
    })


    const [showImagePicker, setShowImagePicker] = useState(false);
    const [showProductPicker, setShowProductPicker] = useState(false);

    return (
        !data ? null :
        <article className="flex flex-col gap-5 rounded-2xl p-4 sm:p-6">
            <div className="flex justify-center">
                <Button
                    className="size-50 bg-(--container-background-sub)"
                    disabled={update.waiting}
                    onClick={() => setShowImagePicker(true)}
                >
                    {
                        img &&
                        <Image src={img.url} alt="商品画像" width={100} height={100} className="size-full" />
                    }
                </Button>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                    商品グループ名
                    <input
                        type="text"
                        disabled={update.waiting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="グループ名を入力"
                        className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none placeholder:text-(--text-color-sub)/50"
                    />
                </label>
                <Button
                    type="button"
                    className="rounded-lg bg-(--app-theme) px-6 py-3 font-bold text-(--app-theme-text) shadow-sm"
                    disabled={!canSave || update.waiting}
                    onClick={() => update.request()}
                >
                    保存
                </Button>
            </div>
            <div className="flex flex-col gap-3 border-t border-(--container-background-sub)/60 pt-5">
                <h3 className="font-bold">商品一覧</h3>
                <div className="rounded-xl border border-dashed border-(--container-background-sub) px-4 py-8 text-center text-sm text-(--text-color-sub)">
                    {
                        productGroupItems.length === 0 ?
                        "商品はまだ登録されていません" :
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {
                                productGroupItems.map((item) => (
                                    <ProductGroupItem key={item.id} storeId={storeId} productGroupId={data.id} item={item} onRemoved={() => setProductGroupItems(c => c.filter(i => i.id !== item.id))}/>
                                ))
                            }
                        </div>
                    }
                </div>
            </div>
            <Button
                type="button"
                className="w-full rounded-lg border border-(--app-theme)/40 px-5 py-3 font-bold text-(--app-theme) sm:w-fit"
                onClick={() => setShowProductPicker(true)}
                disabled={add.waiting}
            >
                商品を追加
            </Button>


            
            <Suspense>
                <Promise_Picker_Image
                    images={images} storeId={storeId} hidden={!showImagePicker}
                    onSelectImg={(img) => {
                        setImg(img);
                        setShowImagePicker(false);
                    }}
                    onCancel={() => setShowImagePicker(false)}
                />
            </Suspense>
            <Suspense>
                <Promise_Picker_Product
                    hidden={!showProductPicker}
                    products={products}
                    onSelect={(product) => {
                        add.request(product.id)
                        setShowProductPicker(false);
                    }}
                    onCancel={() => setShowProductPicker(false)}
                />
            </Suspense>
        </article>
    )
}





type ProductGroupItems_Props = {
    storeId: string,
    productGroupId: string,
    items: AppDB_Types["productGroupItem"]["model"][],
    onRemoved?: (itemId: string) => void
}

function ProductGroupItems() {

}







type ProductGroupItem_Props = {
    storeId: string,
    productGroupId: string,
    item: AppDB_Types["productGroupItem"]["model"]
    onRemoved?: () => void
}

function ProductGroupItem({ storeId, productGroupId, item, onRemoved }: ProductGroupItem_Props) {
    const remove = useAPI(async () => {
        const res = await API_Client.store.productGroup.productGroupItem.remove(storeId, productGroupId, item.id);
        if (res?.body.success) onRemoved?.();
    })
    
    
    return (
        <div className="relative flex min-w-0 items-center gap-3 rounded-xl border border-(--container-background-sub)/60 bg-(--background) p-3 text-left shadow-sm">
            {
                remove.waiting ?
                <div className="flex w-full items-center justify-center gap-2 text-(--text-color-sub)">
                    <Loading>Removing...</Loading>
                </div> :
                <>
                    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-(--container-background-sub)">
                        {
                            item.product.img &&
                            <Image src={item.product.img.url} alt="商品画像" width={100} height={100} className="size-full object-cover" />
                        }
                    </div>
                    <span className="min-w-0 flex-1 truncate font-medium">{item.product.name}</span>
                    <Button
                        className="absolute top-0 right-0 flex justify-center items-center size-9 shrink-0 rounded-full text-(--text-color-sub) hover:text-(--error)"
                        onClick={() => remove.request()}
                    >
                        <X />
                    </Button>
                </>
            }
        </div>
    )
}