import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import Image from "next/image";

// !!!temp: 仮の注文一覧データ
const products = [
    { name: "まつりカレー", orderedAt: "2026年11月30日", quantity: 1, price: 500, status: "未受け取り", statusClass: "bg-(--warning)/12 text-(--warning)" },
    { name: "季節のスイーツ", orderedAt: "2026年11月29日", quantity: 2, price: 350, status: "受取済み", statusClass: "bg-(--success)/12 text-(--success)" },
    { name: "オリジナルグッズ", orderedAt: "2026年11月28日", quantity: 1, price: 800, status: "準備中", statusClass: "bg-(--app-theme)/12 text-(--app-theme)" },
];

const statusOptions = ["すべて", "未受け取り", "受取済み", "準備中"];

export function PageView() {
    return (
        <S_Layout title={"ガイカレまつり"} detail={"order"} toast navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-5 text-(--text-color)">
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">ORDERED ITEMS</p>
                        <h2 className="mt-1 text-2xl font-bold tracking-tight">注文した商品</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <label htmlFor="order-status-filter" className="text-sm font-semibold text-(--text-color-sub)">状態</label>
                        <select
                            id="order-status-filter"
                            defaultValue="すべて"
                            className="rounded-lg border border-(--container-background-sub)/60 bg-(--container-background) px-3 py-2 text-sm font-semibold text-(--text-color)"
                        >
                            {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                        <span className="rounded-full bg-(--container-background) px-3 py-1 text-sm font-semibold text-(--text-color-sub)">
                            {products.length}件
                        </span>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    {products.map((product) => (
                        <article
                            key={product.name}
                            className="flex gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 shadow-sm"
                        >
                            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub)">
                                <Image
                                    src="/picture.png"
                                    alt={product.name}
                                    fill
                                    sizes="80px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-1 items-center justify-between gap-3">
                                <div>
                                    <h3 className="font-bold">{product.name}</h3>
                                    <p className="mt-1 text-sm text-(--text-color-sub)">注文日：{product.orderedAt}</p>
                                    <p className="mt-1 text-sm text-(--text-color-sub)">数量：{product.quantity}点</p>
                                    <label className="mt-2 flex items-center gap-2 text-sm font-semibold text-(--text-color-sub)">
                                        状態
                                        <select
                                            aria-label={`${product.name}の状態`}
                                            defaultValue={product.status}
                                            className={`rounded-full px-3 py-1 text-xs font-bold ${product.statusClass}`}
                                        >
                                            {statusOptions.slice(1).map((status) => <option key={status} value={status}>{status}</option>)}
                                        </select>
                                    </label>
                                </div>
                                <p className="shrink-0 font-bold text-(--app-theme)">
                                    ¥{(product.price * product.quantity).toLocaleString("ja-JP")}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </S_Layout>
    )
}