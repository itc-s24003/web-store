"use client"

import { AppLayout } from "@/libs/element/layout"
import { Loading } from "@/libs/element/loading"

export default function View() {
    return (
        <AppLayout title={"ガイカレまつり"} detail={""}>
            <Loading />
        </AppLayout>
    )
}