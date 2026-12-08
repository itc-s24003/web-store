"use client"


import { AppLayout } from "@/libs/element/layout";
import { AppDB_Types } from "@/libs/db";
import React, { Suspense, use, useEffect, useState } from "react";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { QRCodeSVG } from "qrcode.react";
import { Loading } from "@/libs/element/loading";



type PageView_Props = {
    verifyKey: Promise<AppDB_Types["userVerifyKey"]["model"] | null>
}


export function PageView({ verifyKey }: PageView_Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail={"VERIFY"} toast={false} navigation={<AppNavigation />}>
            <div className="flex flex-col items-center gap-6 py-8">
                <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-(--app-theme-sub) sm:text-3xl">
                    お店でQRコードを提示してください
                </h2>
                <Suspense fallback={<Loading />}>
                    <QR verifyKey={verifyKey} />
                </Suspense>
            </div>
        </AppLayout>
    )
}

type QR_Props = {
    verifyKey: Promise<AppDB_Types["userVerifyKey"]["model"] | null>,
}

function QR({ verifyKey }: QR_Props) {
    const data = use(verifyKey);
    
    const expireTime = new Date(data?.expiresAt ?? 0).getTime();
    
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 100);
        return () => clearInterval(interval);
    }, []);


    const remainingTime = Math.max(0, expireTime - now);
    const minutes = Math.floor(remainingTime / 60000);
    const seconds = Math.floor((remainingTime % 60000) / 1000);
    const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    

    return (
        data ?
        <>
            <div className="rounded-2xl border border-(--app-theme)/25 bg-white p-3 shadow-md">
                <QRCodeSVG value={data.key} size={250} />
            </div>
            <div className="rounded-xl border border-(--app-theme)/20 bg-(--app-theme)/10 px-8 py-4 text-center text-(--app-theme-sub)">
                <p className="text-sm font-medium">有効期限</p>
                <p className="mt-1 text-3xl font-bold tabular-nums text-(--app-theme)">{formattedTime}</p>
            </div>
        </> :
        <div>
            <p className="text-sm font-medium text-(--app-theme-sub)">QRコードの取得に失敗しました</p>
        </div>
    )
}