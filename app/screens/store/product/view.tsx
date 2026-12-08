import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import Image from "next/image";

// !!!temp: 仮の商品一覧データ
const products = [
    { name: "まつりカレー", description: "スパイス香る定番メニュー", price: 500 },
    { name: "季節のスイーツ", description: "季節限定の手作りスイーツ", price: 350 },
    { name: "ドリンクセット", description: "お食事と一緒にどうぞ", price: 250 },
    { name: "オリジナルグッズ", description: "まつりの思い出に", price: 800 },
];

export function PageView() {
    return (
        <S_Layout title="ガイカレまつり" detail="店舗別商品一覧" toast={null} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full flex-col gap-6 p-4 pb-10 text-(--text-color) sm:p-6">
                <div className="rounded-3xl bg-gradient-to-br from-(--app-theme-sub) to-(--app-theme-background-sub) p-6 text-(--app-theme-text) shadow-lg sm:p-8">
                    <p className="text-xs font-bold tracking-[0.2em] text-white/70">STORE PRODUCTS</p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">店舗名の商品一覧</h2>
                    <p className="mt-3 text-sm text-white/80 sm:text-base">この店舗で販売している商品</p>
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => (
                        <article
                            key={product.name}
                            className="group overflow-hidden rounded-2xl border border-(--container-background-sub)/40 bg-(--container-background) shadow-sm transition-shadow hover:shadow-lg"
                        >
                            <div className="relative aspect-square overflow-hidden bg-(--container-background-sub)/30">
                                <Image
                                    src="/picture.png"
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-3 sm:p-4">
                                <h3 className="font-bold leading-snug text-(--app-theme-sub)">{product.name}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-(--text-color-sub)">{product.description}</p>
                                <p className="mt-3 border-t border-(--container-background-sub)/30 pt-3 text-lg font-bold text-(--app-theme)">¥{product.price.toLocaleString("ja-JP")}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </S_Layout>
    )
}