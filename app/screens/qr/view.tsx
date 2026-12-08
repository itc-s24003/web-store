"use client";

import { useEffect, useState } from "react";
import { S_Layout } from "../comp/layout";
import { S_Navigation } from "../comp/navigation";
import { QRCodeSVG } from "qrcode.react";

export function PageView() {
    // !!!temp: 仮の有効期限。実際のQR発行時刻から算出するようにする
    //仮の期限
    const expireTime = 5 * 60 * 1000;
    
    const [now, setNow] = useState(0);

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
        <S_Layout title={"ガイカレまつり"} detail={"verify"} toast navigation={<S_Navigation />}>
            <div className="flex flex-col items-center gap-6 py-8">
                <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-(--app-theme-sub) sm:text-3xl">
                    お店でQRコードを提示してください
                </h2>
                <div className="rounded-2xl border border-(--app-theme)/25 bg-white p-3 shadow-md">
                    {/* !!!temp: 仮のQRコード内容 */}
                    <QRCodeSVG value={"test qr text"} size={250} />
                </div>
                <div className="rounded-xl border border-(--app-theme)/20 bg-(--app-theme)/10 px-8 py-4 text-center text-(--app-theme-sub)">
                    <p className="text-sm font-medium">有効期限</p>
                    <p className="mt-1 text-3xl font-bold tabular-nums text-(--app-theme)">{formattedTime}</p>
                </div>
            </div>
        </S_Layout>
    )
}
