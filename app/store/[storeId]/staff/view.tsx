"use client";

import { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { View_StoreFrontHeader } from "@/libs/element/view/header/storeFront";
import Link from "next/link";
import { use } from "react";
import { StoreStaffNavigation } from "./navigation";



type Props = {
    storeId: string,
    store: Promise<AppDB_Types["store"]["model"] | null>
}

export function PageView({ storeId, store }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail={"STAFF"} navigation={<StoreStaffNavigation storeId={storeId} />} >
            {/* <VSFH store={store} /> */}
            <div className="flex flex-col gap-3">
                <LinkButton href={`./staff/order`}>
                    注文管理
                </LinkButton>
                <LinkButton href={`./staff/productGroup`}>
                    商品グループ管理
                </LinkButton>
                <LinkButton href={`./staff/product`}>
                    商品管理
                </LinkButton>
                <LinkButton href={`./staff/user`}>
                    スタッフ管理
                </LinkButton>
            </div>
        </AppLayout>
    )
}



function LinkButton({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="flex w-full items-center justify-center rounded-lg bg-(--app-theme) px-6 py-3 font-bold text-(--app-theme-text) shadow-sm"
        >
            {children}
        </Link>
    )
}





type VSFH_Props = {
    store: Promise<AppDB_Types["store"]["model"] | null>
}

function VSFH({ store }: VSFH_Props) {
    const data = use(store);
    
    return (
        data && <View_StoreFrontHeader store={data} />
    )
}