"use client"


import { API_Client } from "@/app/api/app/client"
import { AppDB_Types } from "@/libs/db"
import { Button } from "@/libs/element/button"
import { Picker_Image } from "@/libs/element/form/picker/singleImage"
import { AppLayout } from "@/libs/element/layout"
import { Popup } from "@/libs/element/popup"
import { useAPI } from "@/libs/element/state/useAPI"
import { Plus, SquarePen, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import React, { useState, use, Suspense } from "react"
import { StoreStaffNavigation } from "../navigation"

type PageView_Props = {
    storeId: string,
    images: Promise<AppDB_Types["image"]["model"][]>,
    products: Promise<AppDB_Types["product"]["edit"][]>
}

export function PageView({ storeId, images, products }: PageView_Props) {
    const router = useRouter();
    
    const [showCreateForm, setShowCreateForm] = useState(false);
    
    
    return (
        <AppLayout title={"ガイカレまつり"} detail="PRODUCT" navigation={<StoreStaffNavigation storeId={storeId} />}>
            <div className="flex justify-end p-2">
                <Button
                    className="flex items-center p-3 rounded-full bg-(--app-theme) text-(--app-theme-text)"
                    onClick={() => setShowCreateForm(true)}
                >
                    <Plus />
                    商品を追加
                </Button>
                {/* <Button
                    className="p-3 rounded-lg bg-(--app-theme)"
                    onClick={() => setShowCreateForm(true)}
                >
                    商品を追加
                </Button> */}
            </div>

            <Suspense>
                <ProductList storeId={storeId} products={products} />
            </Suspense>

            <Suspense>
                <CreateForm
                    hidden={!showCreateForm}
                    storeId={storeId} images={images}
                    onCreate={(product) => {
                        router.push(`/store/${storeId}/staff/product/${product.id}`);
                    }}
                    onCancel={() => setShowCreateForm(false)}
                />
            </Suspense>

            
        </AppLayout>
    )
}







type CreateForm_Props = {
    storeId: string,
    images: Promise<AppDB_Types["image"]["model"][]>,
    onCreate: (product: AppDB_Types["product"]["edit"]) => void,
    onCancel?: () => void,

} & React.JSX.IntrinsicElements["div"];

function CreateForm({ storeId, images, onCreate, onCancel, ...props }: CreateForm_Props) {
    const [showPicker, setShowPicker] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState(0);
    const [img, setImg] = useState<AppDB_Types["image"]["model"] | null>(null);

    if (Number.isNaN(price)) setPrice(0);



    const create = useAPI(async () => {
        const res = await API_Client.store.product.add(storeId, {
            name,
            description,
            price,
            imgId: img?.id
        });
        if (res?.body.success) {
            onCreate(res.body.data);
        }
    })
    

    return (
        <Popup {...props}>
            <div className="w-full max-w-xl rounded-2xl bg-(--background) p-6 shadow-xl">
                <div className="flex justify-end">
                    <Button>
                        <X onClick={() => onCancel?.()} />
                    </Button>
                </div>
                <h2 className="mb-6 text-xl font-bold">商品を追加</h2>

                <div className="flex flex-col gap-3">
                    <div className="mb-4 flex items-center justify-center">
                        <Button
                            className="size-50 bg-(--container-background-sub)"
                            onClick={() => setShowPicker(true)}
                        >
                            {
                                img &&
                                <Image src={img.url} alt={"選択された画像"} width={200} height={200} className="size-fit"/>
                            }
                        </Button>
                    </div>
                    <label className="flex flex-col gap-2 text-sm font-semibold">
                        商品名
                        <input
                            type="text"
                            value={name}
                            onChange={(ev) => setName(ev.target.value)}
                            placeholder="商品名を入力"
                            className="w-full rounded-lg border border-(--container-background-sub) bg-(--background) px-4 py-3 font-normal outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-semibold">
                        商品説明
                        <textarea
                            value={description}
                            onChange={(ev) => setDescription(ev.target.value)}
                            placeholder="商品説明を入力"
                            className="w-full rounded-lg border border-(--container-background-sub) bg-(--background) px-4 py-3 font-normal outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-semibold">
                        価格
                        <input
                            type="number"
                            min={0}
                            value={price}
                            onChange={(ev) => setPrice(parseInt(ev.target.value))}
                            placeholder="価格を入力"
                            className="w-full rounded-lg border border-(--container-background-sub) bg-(--background) px-4 py-3 font-normal outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <Button
                        disabled={create.waiting}
                        className="w-full p-3 rounded-lg bg-(--app-theme)"
                        onClick={() => create.request()}
                    >
                        追加
                    </Button>
                </div>

                <Suspense>
                    <Picker
                        storeId={storeId}
                        images={images}
                        hidden={!showPicker}
                        onSelectImg={(img) => {
                            setImg(img);
                            setShowPicker(false);
                        }}
                        onCancel={() => setShowPicker(false)}
                    />
                </Suspense>
            </div>
        </Popup>
    )
}








type Picker_Props = {
    storeId: string,
    images: Promise<AppDB_Types["image"]["model"][]>,
    onSelectImg?: (image: AppDB_Types["image"]["model"]) => void,
    onCancel?: () => void,
    hidden?: boolean
}

function Picker({ storeId, images, ...props }: Picker_Props) {
    const [data, setData] = useState(use(images));
    const upload = useAPI(async (file: File) => {
        const res = await API_Client.store.image.add(file, storeId);
        if (res?.body.success) {
            setData([...data, res.body.data]);
        }
    })
    
    return (
        <Picker_Image
            {...props}
            images={data}
            onUpload={(file) => upload.request(file)}
        />
    )
}





type ProductList_Props = {
    storeId: string,
    products: Promise<AppDB_Types["product"]["edit"][]>
}

function ProductList({ storeId, products }: ProductList_Props) {
    const [data, setData] = useState(use(products));
    
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {
                data.map((product) => (
                    <ProductStock key={product.id} storeId={storeId} product={product}
                        onUpdate={(p) => {
                            setData(data.map((d) => d.id === p.id ? p : d));
                        }}
                    />
                ))
            }
        </div>
    )
}







type ProductStock_Props = {
    storeId: string,
    product: AppDB_Types["product"]["edit"],
    onUpdate?: (product: AppDB_Types["product"]["edit"]) => void
}

function ProductStock({ storeId, product, onUpdate }: ProductStock_Props) {
    const [stock, setStock] = useState(product.stock);
    if (Number.isNaN(stock)) setStock(0);
    

    const update = useAPI(async () => {
        const res = await API_Client.store.product.update(storeId, product.id, {
            stock
        });
        if (res?.body.success) {
            onUpdate?.({
                ...product,
                stock
            })
        }
    })

    const canSave = stock !== product.stock && !update.waiting;
    
    return (
        <article className="flex flex-col gap-2 p-3 rounded-2xl border border-(--container-background-sub)">
            <div className="flex gap-5 flex-1 shrink-0 relative">
                <div className="size-20 shrink-0 bg-(--container-background-sub)">
                    {
                        product.img &&
                        <Image
                            src={product.img.url}
                            alt="商品画像"
                            width={100}
                            height={100}
                            className="size-full rounded-lg object-cover"
                        />
                    }
                </div>
                
                <div>
                    <h3 className="text-lg font-bold">{product.name}</h3>
                    <p className="mt-1 text-lg font-bold text-(--app-theme)">¥100</p>
                </div>
                <Link href={`/store/${storeId}/staff/product/${product.id}`} className="absolute top-0 right-0">
                    <SquarePen />
                </Link>
            </div>

            <div className="flex gap-2 flex-col">
                <label className="flex-1 flex flex-col gap-2 text-sm font-semibold text-(--text-color-sub)">
                    在庫数
                </label>
                <div className="flex gap-2">
                    <input
                        id="stock"
                        type="number"
                        min={0}
                        value={stock ?? 0}
                        onChange={(e) => setStock(parseInt(e.target.value))}
                        className="flex-1 min-w-0 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    />
                    <Button
                        disabled={!canSave}
                        onClick={() => update.request()}
                        className="rounded-lg bg-(--app-theme) px-5 py-3 font-bold text-(--app-theme-text) shadow-sm transition-opacity hover:opacity-90 disabled:bg-gray-300 disabled:text-white whitespace-nowrap"
                    >
                        {update.waiting ? "保存中..." : "保存"}
                    </Button>
                </div>
            </div>

        </article>
    )
}