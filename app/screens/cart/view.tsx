import { ShoppingBag, Trash } from "lucide-react";
import { S_Layout } from "../comp/layout";
import { S_Navigation } from "../comp/navigation";
import { Price } from "@/libs/element/price";
import { Button } from "@/libs/element/button";

export function PageView() {
    return (
        <S_Layout title={"ガイカレまつり"} detail={"cart"} toast navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-5 text-(--text-color)">
                <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">YOUR CART</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">カート</h2>
                </div>
                <div className="flex flex-col gap-4">
                    <StoreCart />
                    <StoreCart />
                    <StoreCart />
                    <StoreCart />
                </div>
            </div>
        </S_Layout>
    )
}


function StoreCart() {
    return (
        <section className="overflow-hidden rounded-2xl border border-(--container-background-sub)/70 bg-(--container-background) text-(--text-color) shadow-sm">
            <div className="flex items-center justify-between border-b border-(--container-background-sub)/50 px-4 py-3 sm:px-5">
                <h3 className="font-bold">店舗名</h3>
                <div className="flex items-center gap-1.5 rounded-full bg-(--container-background) px-3 py-1.5 text-sm font-semibold text-(--text-color-sub)">
                    <ShoppingBag size={17} />
                    <span>2点</span>
                </div>
            </div>
            <div className="flex flex-col gap-3 p-3 sm:p-4">
                <article className="flex gap-3 rounded-xl border border-(--container-background-sub)/50 bg-(--background) p-3">
                    <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub) sm:size-28">
                        <div className="size-full bg-[url('/picture.png')] bg-cover bg-center" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="truncate font-bold">商品名</h4>
                                <p className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">商品説明が入ります。</p>
                            </div>
                            <Button
                                aria-label="商品を削除"
                                className="rounded-full p-2 text-(--text-color-sub) hover:bg-(--error)/10 hover:text-(--error) shrink-0 size-fit"
                            >
                                <Trash size={17} />
                            </Button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center">
                                <Price className="text-lg font-bold text-(--app-theme)">100</Price>
                                <p className="text-sm text-(--text-color-sub)">/1点</p>
                            </div>
                            <div className="flex items-center rounded-lg border border-(--app-theme-sub)/30 bg-(--background) p-1">
                                <Button aria-label="数量を減らす" className="flex size-7 items-center justify-center rounded-md text-lg font-bold hover:bg-(--app-theme-sub)/10">
                                    -
                                </Button>
                                <span className="min-w-10 text-center text-base font-bold">1</span>
                                <Button aria-label="数量を増やす" className="flex size-7 items-center justify-center rounded-md text-lg font-bold hover:bg-(--app-theme-sub)/10">
                                    +
                                </Button>
                            </div>
                        </div>
                    </div>
                </article>
                <div>
                    <div className="flex items-center justify-between rounded-xl bg-(--background) px-4 py-3">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-(--text-color-sub)">合計金額</span>
                        </div>
                        <p className="text-2xl font-bold text-(--app-theme)">¥100</p>
                    </div>
                    <Button className="w-full rounded-xl bg-(--app-theme) py-3 font-bold text-(--app-theme-text) transition-opacity hover:opacity-90">
                        この店舗で注文する
                    </Button>
                </div>
            </div>
        </section>
    )
}