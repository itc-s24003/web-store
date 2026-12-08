"use client"


import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout, AppView } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper";
import { AppNavigation, Navigation } from "@/libs/element/layout/navigation";
import { View_Header } from "@/libs/element/view/header";
import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type PageView_Props = {
    
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ ...base }: PageView_Props) {
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"login"} navigation={<AppNavigation />}>
            <div className="mx-auto flex w-full max-w-lg flex-col justify-center gap-8 rounded-3xl  p-6 text-(--text-color)  sm:p-10">
                <section className="flex flex-col items-center gap-5">
                    <Image src="/logo_512.png" alt="" width={96} height={96} className="rounded-2xl" />
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-center text-sm text-(--text-color-sub)">Google アカウントでログインしてください。</p>
                    </div>
                </section>
                <section className="flex flex-col gap-5">
                    
                    <Button
                        className="rounded-xl border-2 border-(--container-background-sub) p-4 font-bold"
                        onClick={() => signIn("google")}
                    >
                        Google アカウントでログイン
                    </Button>
                    <p className="text-center text-xs leading-5 text-(--text-color-sub)">ログインすると、利用規約とプライバシーポリシーに同意したことになります。</p>
                </section>
            </div>
        </AppLayout>
    )
}