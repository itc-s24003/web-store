"use client"

import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLabel_Error, AppLabel_Primary, AppLabel_Success, AppLabel_Warning } from "@/libs/element/label";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { Popup } from "@/libs/element/popup";
import { useCamera } from "@/libs/element/state/useCamera";
import { useQR_Reader } from "@/libs/element/state/useQR_Reader";
import { useVideo } from "@/libs/element/state/useVideo";
import { Check, CheckCircle2, Clock, QrCode, ScanLine, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense, use, useEffect, useRef, useState } from "react";
import z from "zod";
import { StoreStaffNavigation } from "../navigation";



type OrderCardProps = {
    order: AppDB_Types["order"]["orderMin"]
}


function OrderCard({ order }: OrderCardProps) {
    return (
        <article className="flex flex-col gap-4 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">注文#{order.index}</h3>
                {
                    order.isCanceled ?
                    <AppLabel_Error>
                        <X />キャンセル済み
                    </AppLabel_Error> :
                    order.isReceived ?
                    <AppLabel_Success>
                        <Check />受取済み
                    </AppLabel_Success> :
                    order.isReady ?
                    <AppLabel_Primary>
                        <CheckCircle2 />準備完了
                    </AppLabel_Primary> :
                    <AppLabel_Warning>
                        <Clock />準備中
                    </AppLabel_Warning>
                }
            </div>
            <div>
                {
                    order.cartItems.map((item, index) => (
                        <CartItem key={index} cartItem={item} />
                    ))
                }
            </div>
        </article>
    );
}


type CartItem_Props = {
    cartItem: AppDB_Types["cartItem"]["min"],
}

function CartItem({ cartItem }: CartItem_Props) {
    return (
        <div className="flex items-center justify-between rounded-xl bg-(--background) px-4 py-3">
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-(--text-color-sub)">{cartItem.product.name}</span>
            </div>
            <span className="font-bold text-(--app-theme)">{cartItem.count}個</span>
        </div>
    )
}













type PageView_Props = {
    storeId: string,
    orders: Promise<AppDB_Types["order"]["orderMin"][]>
}

export function PageView({ storeId, orders }: PageView_Props) {
    const router = useRouter();
    // const s = use(store);


    
    const [showQR_Reader, setShowQR_Reader] = useState(false);
    
    const video = useRef<HTMLVideoElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [size, setSize] = useState(0);
    const camera = useCamera();
    const qr = useQR_Reader(canvas, (code) => {
        setShowQR_Reader(false);
        camera.stopCamera();
    }, true);
    useVideo(video, (video) => {
        const minSize = Math.min(video.videoWidth, video.videoHeight);
        setSize(minSize);
        
        if (canvas.current) {
            const ctx = canvas.current.getContext("2d");
            const px = (video.videoWidth - minSize) / 2;
            const py = (video.videoHeight - minSize) / 2;
            if (ctx) {
                ctx.drawImage(video, px, py, minSize, minSize, 0, 0, minSize, minSize);
                qr.readQRCode();
            }
        }
    });
    useEffect(() => {
        if (video.current && camera.media) {
            video.current.srcObject = camera.media;
            video.current.play();
        }
    }, [camera]);

    useEffect(() => {
        if (qr.qrText) {
            if (z.ulid().safeParse(qr.qrText).success) {
                router.push(`./staff/order/${qr.qrText}`);
                qr.clearResult();
            }
        }
    }, [qr, router]);



    
    
    return (
        <AppLayout title="注文受け渡し" detail="スタッフ" navigation={<StoreStaffNavigation storeId={storeId} />}>
            <section className="sticky top-0 rounded-2xl border border-(--app-theme)/30 bg-(--background)/80 backdrop-blur-xs">
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between bg-(--app-theme)/5">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--app-theme)/30 text-(--app-theme)">
                            <QrCode size={22} aria-hidden="true" />
                        </div>
                        <h3 className="font-bold">受け渡し確認</h3>
                    </div>
                    <Button
                        onClick={() => {
                            setShowQR_Reader(true);
                            camera.startCamera();
                            qr.clearResult();
                        }}
                        type="button"
                        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-(--app-theme) px-4 py-3 font-bold text-(--app-theme-text)"
                    >
                        <QrCode size={18} aria-hidden="true" />
                        QR確認
                    </Button>
                </div>
            </section>
            <Suspense fallback={<Loading />}>
                <Os orders={orders} />
            </Suspense>


            <Popup hidden={!showQR_Reader} className="flex flex-col gap-5">
                <div className="w-full max-w-sm text-center text-(--app-theme-text)">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-(--primary)">
                        <ScanLine size={25} aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold">QRコードを読み取る</h2>
                    <p className="mt-1 text-sm opacity-75">注文者のQRコードを枠内に合わせてください</p>
                </div>
                <div className="aspect-square w-2/3 relative overflow-hidden rounded-2xl bg-(--container-background) p-3 shadow-2xl">
                    <video ref={video} autoPlay playsInline hidden/>
                    <canvas ref={canvas} width={size} height={size} className="size-full rounded-xl"/>
                </div>
                <Button
                    className="w-full max-w-sm rounded-xl bg-(--container-background) px-4 py-3 text-base font-bold text-(--text-color) shadow-md"
                    onClick={() => {
                        setShowQR_Reader(false);
                        camera.stopCamera();
                        qr.clearResult()
                    }}
                >
                    閉じる
                </Button>
            </Popup>
        </AppLayout>
    )
}


type Os_Props = {
    orders: Promise<AppDB_Types["order"]["orderMin"][]>
}

function Os({ orders }: Os_Props) {
    const data = use(orders);

    return (
        <div className="flex flex-col gap-3 p-3 overflow-y-auto">
            {data.map((order) => (
                <OrderCard key={order.id} order={order} />
            ))}
        </div>
    )
}