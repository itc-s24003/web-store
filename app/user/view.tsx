"use client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";




type Props = {
    staffs: Promise<AppDB_Types["staff"]["detail"][]>
}

export function PageView({ staffs }: Props) {
    return (
        <AppLayout title="ガイカレまつり" detail="USER" navigation={<AppNavigation />}>
            <div className="flex flex-col gap-6">
                <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <h2 className="mb-3 text-base font-semibold">言語</h2>
                    <select
                        aria-label="言語"
                        className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                    >
                        <option>デフォルト</option>
                        <option>英語</option>
                        <option>日本語</option>
                    </select>
                </section>
                <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <h2 className="mb-3 text-base font-semibold text-gray-900">スタッフ</h2>
                    <StoreStaffList staffs={staffs} />
                </section>
                <Button className="w-full">
                    ログアウト
                </Button>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
                    <Link className="underline underline-offset-2 hover:text-gray-900" href="/privacy">
                        プライバシーポリシー
                    </Link>
                    <Link className="underline underline-offset-2 hover:text-gray-900" href="/terms">
                        利用規約
                    </Link>
                </div>
            </div>
        </AppLayout>
    )
}






type StoreStaffList_Props = {
    staffs: Promise<AppDB_Types["staff"]["detail"][]>
}

function StoreStaffList({ staffs }: StoreStaffList_Props) {
    const data = use(staffs);



    return (
        <div className="flex flex-col gap-3">
            {data.map((staff) => (
                <Link
                    className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 transition-colors hover:border-gray-300 hover:bg-gray-50"
                    href={`/store/${staff.store.id}/staff`}
                    key={staff.id}
                >
                    <div className="size-20">
                        {
                            staff.store.img &&
                            <Image
                                src={staff.store.img.url} alt={""}
                                width={48}
                                height={48}
                                className="size-full shrink-0 rounded-md"
                            />
                        }
                    </div>
                    <span className="font-medium text-gray-800">{staff.store.name}</span>
                </Link>
            ))}
        </div>
    )
}





const stores = [{ name: "店舗名", href: "/staff" }];

function StoreLinkList() {
    return (
        <div className="flex flex-col gap-3">
            {stores.map((store) => (
                <Link
                    className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 transition-colors hover:border-gray-300 hover:bg-gray-50"
                    href={store.href}
                    key={store.name}
                >
                    <svg
                        aria-label={`${store.name}の画像`}
                        className="h-12 w-12 shrink-0 rounded-md"
                        role="img"
                        viewBox="0 0 48 48"
                        width="48"
                        height="48"
                    >
                        <rect width="48" height="48" className="fill-gray-100" />
                        <circle cx="33" cy="15" r="5" className="fill-amber-300" />
                        <path d="M5 39 18 24l8 9 5-6 12 12Z" className="fill-emerald-500" />
                    </svg>
                    <span className="font-medium text-gray-800">{store.name}</span>
                </Link>
            ))}
        </div>
    );
}
