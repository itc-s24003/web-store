import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import { Button } from "@/libs/element/button";
import { MailPlus, Trash2, Users } from "lucide-react";

type Staff = {
    name: string;
    email: string;
};

function StaffRow({ staff }: { staff: Staff }) {
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--text-color-sub) shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
                <span className="font-bold text-(--app-theme-sub)">{staff.name}</span>
                <span className="text-sm">{staff.email}</span>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
                <label className="flex items-center gap-2 text-sm font-semibold">
                    役割
                    <select
                        defaultValue="staff"
                        className="h-10 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-sm font-semibold text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    >
                        <option value="staff">スタッフ</option>
                        <option value="owner">オーナー</option>
                    </select>
                </label>
                <Button
                    type="button"
                    aria-label={`${staff.name}を削除`}
                    title={`${staff.name}を削除`}
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--error)/25 text-(--error) transition-colors hover:bg-(--error)/5"
                >
                    <Trash2 size={18} aria-hidden="true" />
                </Button>
            </div>
        </div>
    );
}

export function PageView() {
    return (
        <S_Layout title={"店舗スタッフ管理"} detail={"スタッフ設定"} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
                <section className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--app-theme-sub) shadow-sm sm:p-5">
                    <div>
                        <p className="text-xs font-bold tracking-[0.16em] text-(--app-theme-sub)/65">TEAM ACCESS</p>
                        <h2 className="mt-1 text-xl font-bold">スタッフを追加</h2>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                        <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                            メールアドレス
                            <input
                                type="email"
                                placeholder="staff@example.com"
                                className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none placeholder:text-(--text-color-sub)/50 focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                            />
                        </label>
                        <Button
                            type="button"
                            className="flex items-center justify-center gap-2 rounded-lg bg-(--app-theme) px-5 py-3 font-bold text-(--app-theme-text) shadow-sm transition-opacity hover:opacity-90 sm:shrink-0"
                        >
                            <MailPlus size={18} aria-hidden="true" />
                            追加
                        </Button>
                    </div>
                </section>

                <section className="flex flex-col gap-3 text-(--app-theme-sub)">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-xl font-bold">スタッフ一覧</h2>
                        <span className="flex shrink-0 items-center gap-2 rounded-full bg-(--app-theme-background) px-3 py-1.5 text-sm font-semibold text-(--app-theme-text)">
                            <Users size={16} aria-hidden="true" />
                            2名
                        </span>
                    </div>
                    <div className="flex flex-col gap-2">
                        {[
                            { name: "山田 花子", email: "hanako@example.com" },
                            { name: "佐藤 太郎", email: "taro@example.com" },
                        ].map((staff) => (
                            <StaffRow key={staff.email} staff={staff} />
                        ))}
                    </div>
                </section>
            </div>
        </S_Layout>
    )
}