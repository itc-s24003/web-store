"use client"

import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { Popup } from "@/libs/element/popup";
import { Upload } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { Input } from "../../template/input";

type Props = {
    images?: AppDB_Types["image"]["model"][],
    onUpload?: (file: File) => void;
    onSelect?: (image: AppDB_Types["image"]["model"]) => void;
    onCancel?: () => void;

} & React.JSX.IntrinsicElements["div"];




export function Picker_Image({ images = [], onUpload, onSelect, onCancel, hidden, ...props }: Props) {
    const [showUploadPopup, setShowUploadPopup] = useState(false);

    const [uploadImage, setUploadImage] = useState<File | null>(null);
    
    
    return (
        <>
            {/* <Button
                onClick={() => setShowSelectPopup(true)}
                className={[
                    className,
                    "flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-(--container-background-sub) bg-(--container-background) p-4 text-(--text-color-sub) transition-colors hover:border-(--app-theme)/60 hover:bg-(--app-theme)/5"
                ].join(" ")}
            >
                {currentImage ? (
                    <Image src={currentImage.url} alt="" width={500} height={500} className="size-full object-contain" />
                ) : (
                    <div className="flex flex-col items-center gap-3 text-center">
                        <ImageIcon aria-hidden="true" size={32} className="text-(--app-theme)" />
                        <p className="text-sm font-semibold">画像が選択されていません</p>
                    </div>
                )}
            </Button> */}
            <Popup
                hidden={hidden}
                {...props}
            >
                <div className="flex max-h-[85vh] w-full max-w-xl flex-col gap-5 overflow-y-auto rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-5 text-(--text-color) shadow-2xl sm:p-6">
                    <div className="flex justify-end gap-3">
                        <CancelButton onClick={() => onCancel?.()} />
                        <UploadButton
                            onClick={() => setShowUploadPopup(true)}
                        >
                            画像をアップロード
                        </UploadButton>
                    </div>
                    {images.length > 0 ? (
                        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                            {images.map((image) => (
                                <Button
                                    key={image.id}
                                    className="aspect-square overflow-hidden rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-1 transition-colors hover:border-(--app-theme) hover:ring-2 hover:ring-(--app-theme)/20"
                                    onClick={() => onSelect?.(image)}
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
                        <Input type="file" accept="image/*" className="hidden" onChange={(e) => setUploadImage(e.target.files?.[0] ?? null)} />
                        {uploadImage && (
                            <Image src={URL.createObjectURL(uploadImage)} alt="" width={500} height={500} className="size-full object-contain" />
                        )}
                    </label>
                </div>
            </Popup>
        </>
    )
}


function CancelButton({ onClick, className = "" }: { onClick: () => void; className?: string }) {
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

