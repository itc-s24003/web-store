import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import { Button } from "@/libs/element/button";
import { CheckCircle2, Clock3, PackageCheck, QrCode } from "lucide-react";

const orders = [
    {
        number: "注文 #1024",
        customer: "山田 花子",
        items: "まつりカレー、ドリンクセット",
        status: "受け渡し待ち",
        statusClass: "bg-(--warning)/12 text-(--warning)",
        statusIcon: <Clock3 size={16} aria-hidden="true" />,
    },
    {
        number: "注文 #1023",
        customer: "佐藤 太郎",
        items: "季節のスイーツ × 2",
        status: "準備中",
        statusClass: "bg-(--app-theme)/12 text-(--app-theme)",
        statusIcon: <PackageCheck size={16} aria-hidden="true" />,
    },
    {
        number: "注文 #1022",
        customer: "鈴木 一郎",
        items: "オリジナルグッズ",
        status: "受け渡し済み",
        statusClass: "bg-(--success)/12 text-(--success)",
        statusIcon: <CheckCircle2 size={16} aria-hidden="true" />,
    },
];

export function PageView() {
    return (
        <S_Layout title="注文受け渡し" detail="スタッフ" navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 p-4 text-(--text-color) sm:p-6">
                <div className="flex items-end justify-between gap-3">
                    <div>
                        <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">ORDER HANDOFF</p>
                        <h2 className="mt-1 text-2xl font-bold tracking-tight">受け渡し状況</h2>
                    </div>
                    <span className="rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)">
                        {orders.length}件
                    </span>
                </div>
                <section className="flex flex-col gap-3 rounded-2xl border border-(--app-theme)/30 bg-(--app-theme)/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--app-theme)/10 text-(--app-theme)">
                            <QrCode size={22} aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="font-bold">受け渡し確認</h3>
                            <p className="mt-1 text-sm text-(--text-color-sub)">お客様のQRコードを読み取って受け渡し状況を確認</p>
                        </div>
                    </div>
                    <Button
                        type="button"
                        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-(--app-theme) px-4 py-3 font-bold text-(--app-theme-text)"
                    >
                        <QrCode size={18} aria-hidden="true" />
                        QR確認
                    </Button>
                </section>
                <div className="flex flex-col gap-3">
                    {orders.map((order) => (
                        <article
                            key={order.number}
                            className="flex flex-col gap-4 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-bold">{order.number}</h3>
                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${order.statusClass}`}>
                                        {order.statusIcon}
                                        {order.status}
                                    </span>
                                </div>
                                <p className="text-sm text-(--text-color-sub)">注文者：{order.customer}</p>
                                <p className="text-sm text-(--text-color-sub)">商品：{order.items}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </S_Layout>
    )
}