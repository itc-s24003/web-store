"use client"

import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { Popup } from "@/libs/element/popup";
import { useAPI } from "@/libs/element/state/useAPI";
import { genPromiseProps } from "@/libs/element/view/type.gen";
import { Upload, X } from "lucide-react";
import Image from "next/image";
import React, { use, useState } from "react";



type Picker_Props = {
    images: AppDB_Types["image"]["model"][],
    onUpload?: (file: File) => void,
    onSelectImg?: (image: AppDB_Types["image"]["model"]) => void,
    onCancel?: () => void,
    onRemove?: (image: AppDB_Types["image"]["model"]) => void
}


export type Props = Picker_Props & React.JSX.IntrinsicElements["div"];




export function Picker_Image({ images, onUpload, onSelectImg, onCancel, onRemove, hidden, ...props }: Props) {
    const [showUploadPopup, setShowUploadPopup] = useState(false);

    const [uploadImage, setUploadImage] = useState<File | null>(null);

    const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
    const selectedImage = images.find((img) => img.id === selectedImageId);
    
    
    
    
    return (
        <>
            <Popup
                hidden={hidden}
                {...props}
            >
                <div className="flex max-h-[85vh] w-full max-w-xl flex-col gap-5 overflow-y-auto rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-5 text-(--text-color) shadow-2xl sm:p-6">
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-3">
                            <CancelButton onClick={() => onCancel?.()} />
                            {
                                onRemove && selectedImage &&
                                <ButtonTemplate
                                    onClick={() => onRemove(selectedImage)}
                                >
                                    削除
                                </ButtonTemplate>
                            }
                            <ButtonTemplate
                                className="ml-auto"
                                onClick={() => {
                                    if (selectedImage) onSelectImg?.(selectedImage);
                                }}
                            >
                                選択
                            </ButtonTemplate>
                        </div>
                        <div className="flex justify-end">
                            <UploadButton
                                onClick={() => setShowUploadPopup(true)}
                            >
                                画像をアップロード
                            </UploadButton>
                        </div>
                    </div>
                    {images.length > 0 ? (
                        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                            {images.map((image) => (
                                <Button
                                    key={image.id}
                                    className={[
                                        "relative aspect-square overflow-hidden rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-1 transition-colors hover:border-(--app-theme) hover:ring-2 hover:ring-(--app-theme)/20",
                                        selectedImageId === image.id ? "ring-2 ring-(--app-theme)" : ""
                                    ].join(" ")}
                                    onClick={() => setSelectedImageId(image.id)}
                                >
                                    <Image src={image.url} alt="" width={96} height={96} className="size-full object-cover" />
                                </Button>
                            ))}
                        </div>
                    ) : (
                        <p className="rounded-xl border border-dashed border-(--container-background-sub) bg-(--background) px-4 py-10 text-center text-sm text-(--text-color-sub)">
                            選択できる画像はありません
                        </p>
                    )}
                </div>
            </Popup>
            <Popup
                hidden={hidden || !showUploadPopup}
                {...props}
            >
                <div className="flex w-full max-w-xl flex-col gap-5 rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-5 text-(--text-color) shadow-2xl sm:p-6">
                    <div className="flex justify-end gap-3">
                        <CancelButton onClick={() => setShowUploadPopup(false)} className="self-end" />
                        <UploadButton
                            onClick={() => {
                                if (uploadImage) onUpload?.(uploadImage);
                            }}
                        >
                            アップロード
                        </UploadButton>
                    </div>
                    <label className="flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-(--container-background-sub) bg-(--container-background) p-4 text-(--text-color-sub) transition-colors hover:border-(--app-theme)/60 hover:bg-(--app-theme)/5">
                        <p className="absolute text-sm text-(--text-color-sub)">
                            アップロードする画像を選択
                        </p>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => setUploadImage(e.target.files?.[0] ?? null)} />
                        {uploadImage && (
                            <Image src={URL.createObjectURL(uploadImage)} alt="" width={500} height={500} className="size-full object-contain" />
                        )}
                    </label>
                </div>
            </Popup>
        </>
    )
}


function ButtonTemplate({ className, ...props}: React.JSX.IntrinsicElements["button"]) {
    return (
        <Button
            {...props}
            className={`${className} rounded-lg border border-(--container-background-sub)/60 px-4 py-2 text-sm font-semibold text-(--text-color-sub) transition-colors hover:bg-(--background)`}
        />
    )
}



function CancelButton({ onClick, className }: { onClick: () => void; className?: string }) {
    return (
        <Button
            onClick={onClick}
            className={`rounded-lg border border-(--container-background-sub)/60 px-4 py-2 text-sm font-semibold text-(--text-color-sub) transition-colors hover:bg-(--background) ${className}`}
        >
            キャンセル
        </Button>
    );
}

function UploadButton({
    onClick,
    children
}: {
    onClick?: () => void;
    children: React.ReactNode;
}) {
    return (
        <Button onClick={onClick} className={"inline-flex items-center gap-2 rounded-lg bg-(--app-theme) px-4 py-2 text-sm font-bold text-(--app-theme-text) transition-colors hover:brightness-95"}>
            <Upload aria-hidden="true" size={18} />
            {children}
        </Button>
    );
}








type Promise_Picker_Image_Props = genPromiseProps<Omit<Omit<Picker_Props, "onUpload">, "onRemove">, "images"> & {
    storeId: string,
    onUpload?: (img: AppDB_Types["image"]["model"]) => void
} & React.JSX.IntrinsicElements["div"];



export function Promise_Picker_Image({ images, storeId, onUpload, ...props }: Promise_Picker_Image_Props) {
    const [imgs, setImgs] = useState(use(images));
    const upload = useAPI(async (file: File) => {
        const res = await API_Client.store.image.add(file, storeId);
        if (res?.body.success) {
            const data = res.body.data;
            setImgs((prev) => [...prev, data]);
            onUpload?.(data);
        }
    })

    const remove = useAPI(async (imageId: string) => {
        const res = await API_Client.store.image.remove(storeId, imageId);
        if (res?.body.success) {
            setImgs((prev) => prev.filter((img) => img.id !== imageId));
        }
    })
    
    
    
    return (
        <Picker_Image
            {...props}
            images={imgs}
            onRemove={(img) => remove.request(img.id)}
            onUpload={(file) => upload.request(file)}
        />
    )
}