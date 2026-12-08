"use client"


import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { MailPlus, Trash2, Users } from "lucide-react";
import { use, useState } from "react";
import { StoreStaffNavigation } from "../navigation";
import { useAPI } from "@/libs/element/state/useAPI";
import { API_Client } from "@/app/api/app/client";



type Props = {
    storeId: string,
    staffs: Promise<AppDB_Types["staff"]["edit"][]>
}

export function PageView({ storeId, staffs }: Props) {
    return (
        <AppLayout title={"店舗スタッフ管理"} detail={"スタッフ設定"} navigation={<StoreStaffNavigation storeId={storeId} />}>
            <Editor storeId={storeId} staffs={staffs} />
        </AppLayout>
    )
}





function Editor({ storeId, staffs }: Props) {
    const [data, setData] = useState(use(staffs));
    const [email, setEmail] = useState("");

    const add = useAPI(async (email: string) => {
        const res = await API_Client.store.staff.add(storeId, email);
        if (res?.body.success) {
            const newStaff = res.body.data;
            setData((prev) => [...prev, newStaff]);
            setEmail("");
        }
    });

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
            <section className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--app-theme-sub) shadow-sm sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                    <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                        メールアドレス
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="staff@example.com"
                            className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none placeholder:text-(--text-color-sub)/50 focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <Button
                        type="button"
                        disabled={!email || add.waiting}
                        onClick={() => add.request(email)}
                        className="flex items-center justify-center gap-2 rounded-lg bg-(--app-theme) px-5 py-3 font-bold text-(--app-theme-text) shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:shrink-0"
                    >
                        <MailPlus size={18} aria-hidden="true" />
                        {add.waiting ? "追加中..." : "追加"}
                    </Button>
                </div>
            </section>

            <section className="flex flex-col gap-3 text-(--app-theme-sub)">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-bold">スタッフ一覧</h2>
                    <span className="flex shrink-0 items-center gap-2 rounded-full bg-(--app-theme-background) px-3 py-1.5 text-sm font-semibold text-(--app-theme-text)">
                        <Users size={16} aria-hidden="true" />
                        {data.length}名
                    </span>
                </div>
                <div className="flex flex-col gap-2">
                    {data.map((staff) => (
                        <StaffRow
                            key={staff.id}
                            storeId={storeId}
                            staff={staff}
                            onRemoved={() => setData((prev) => prev.filter((item) => item.userId !== staff.userId))}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}






type StaffRowProps = {
    storeId: string,
    staff: AppDB_Types["staff"]["edit"],
    onRemoved?: () => void,
    onUpdated?: (isOwner: boolean) => void,
};

function StaffRow({ storeId, staff, onRemoved, onUpdated }: StaffRowProps) {
    const [isOwner, setIsOwner] = useState(staff.isOwner);
    
    const update = useAPI(async (owner: boolean) => {
        const res = await API_Client.store.staff.update(storeId, staff.id, { isOwner: owner });
        if (res?.body.success) {
            onUpdated?.(owner);
            setIsOwner(owner);
        }
    });

    const remove = useAPI(async () => {
        const res = await API_Client.store.staff.remove(storeId, staff.id);
        if (res?.body.success) {
            onRemoved?.();
        }
    });
    
    
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--text-color-sub) shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
                <span className="font-bold text-(--app-theme-sub)">{staff.id}</span>
                <span className="text-sm">{staff.userId}</span>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
                <label className="flex items-center gap-2 text-sm font-semibold">
                    役割
                    <select
                        value={isOwner ? "true" : "false"}
                        disabled={update.waiting}
                        onChange={(event) => {
                            const newIsOwner = event.target.value === "true";
                            update.request(newIsOwner);
                        }}
                        className="h-10 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    >
                        <option value="false">スタッフ</option>
                        <option value="true">オーナー</option>
                    </select>
                </label>
                <Button
                    disabled={remove.waiting}
                    onClick={remove.request}
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--error)/25 text-(--error) transition-colors hover:bg-(--error)/5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Trash2 size={18} aria-hidden="true" />
                </Button>
            </div>
        </div>
    );
}