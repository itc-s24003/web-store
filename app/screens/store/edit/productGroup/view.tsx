"use client";

import { S_Layout } from "@/app/screens/comp/layout";
import { Button } from "@/libs/element/button";
import { Field } from "@/libs/element/field";
import { Picker_Product } from "@/libs/element/form/picker/product";
import { Picker_Image } from "@/libs/element/form/picker/singleImage";
import { Package, X } from "lucide-react";
import { useState } from "react";

export function PageView() {
    const [showImagePicker, setShowImagePicker] = useState(false);
    const [showProductPicker, setShowProductPicker] = useState(false);
    
    
    return (
        <S_Layout title="商品グループ編集" detail="商品管理">
            <Field name="商品グループ情報" className="flex flex-col gap-4 p-3">
                <article className="flex flex-col gap-5 rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--text-color) shadow-sm sm:p-6">
                    <Button
                        className="relative flex justify-center items-center aspect-3/2 max-w-150 w-full mx-auto rounded-lg border border-dashed border-(--container-background-sub)/50 bg-(--container-background) text-(--text-color-sub) transition-colors hover:border-(--app-theme)/60 hover:bg-(--app-theme)/5"
                        onClick={() => setShowImagePicker(true)}
                    >
                        <p className="absolute">画像を選択</p>
                    </Button>
                    <div className="flex gap-4 items-end">
                        <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                            商品グループ名
                            <input
                                type="text"
                                placeholder="グループ名を入力"
                                className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none placeholder:text-(--text-color-sub)/50"
                            />
                        </label>
                        <Button
                            type="button"
                            className="rounded-lg bg-(--app-theme) px-6 py-3 font-bold text-(--app-theme-text) shadow-sm"
                        >
                            保存
                        </Button>
                    </div>
                    <div className="flex flex-col gap-3 border-t border-(--container-background-sub)/60 pt-5">
                        <h3 className="font-bold">商品一覧</h3>
                        <ProductPrev name={"テスト商品"} onRemove={() => {}} />
                        {/* <div className="rounded-xl border border-dashed border-(--container-background-sub) px-4 py-8 text-center text-sm text-(--text-color-sub)">
                            商品はまだ登録されていません
                        </div> */}
                    </div>
                    <Button
                        type="button"
                        className="w-full rounded-lg border border-(--app-theme)/40 px-5 py-3 font-bold text-(--app-theme) sm:w-fit"
                        onClick={() => setShowProductPicker(true)}
                    >
                        商品を追加
                    </Button>
                </article>

                <Picker_Image className="size-full" hidden={!showImagePicker} onCancel={() => setShowImagePicker(false)}/>
                <Picker_Product hidden={!showProductPicker} products={[]} onSelect={(product) => {}} onCancel={() => setShowProductPicker(false)}/>
            </Field>
        </S_Layout>
    )
}




type ProductPrevProps = {
    name: string;
    onRemove: () => void;
}

function ProductPrev({ name, onRemove }: ProductPrevProps) {
    return (
        <div className="flex items-center gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-3 shadow-sm">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-(--container-background-sub)/30 text-(--text-color-sub)">
                <Package aria-hidden="true" className="size-8" />
            </div>
            <div className="flex-1">
                <h3 className="font-semibold">{name}</h3>
            </div>
            <Button
                type="button"
                onClick={onRemove}
                aria-label={`${name}を商品グループから削除`}
                className="flex size-10 shrink-0 items-center justify-center rounded-lg text-(--text-color-sub) transition-colors hover:bg-red-500/10 hover:text-red-600"
            >
                <X aria-hidden="true" className="size-5" />
            </Button>
        </div>
    )
}