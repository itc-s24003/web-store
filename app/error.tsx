"use client"

import { AppLayout } from "@/libs/element/layout"
import { TriangleAlert } from "lucide-react"



export default function PageView() {
    return (
        <AppLayout title={"Server Error"} detail={""}>
            <section className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <TriangleAlert />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    問題が発生しました
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                    問題が発生しました。後ほど再度お試しください。
                </p>
            </section>
        </AppLayout>
    )
}