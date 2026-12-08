"use client"

import { Price } from "@/libs/element/price";
import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { S_Layout } from "../comp/layout";
import { S_Navigation } from "../comp/navigation";
import { Carousel } from "@/libs/element/carousel";

export function PageView() {
    return (
        <S_Layout title={"ガイカレまつり"} detail={"home"} toast navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full flex-col gap-7 p-5 pb-10 text-(--text-color)">
                <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">YOUR HOME</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">ホーム</h2>
                </div>
                <Carousel
                    showIndicators
                    showNavigation
                    autoPlayInterval={5000}
                    className="aspect-8/5 w-full sm:h-80 "
                    navigationClassName="absolute sm:relative hidden sm:flex"
                    navigationClassNameL="left-0 z-1"
                    navigationClassNameR="right-0"
                >
                    <FeaturedArticle />
                    <FeaturedArticle />
                </Carousel>
                <ProductGroups />
                <Products />
            </div>
        </S_Layout>
    )
}

function FeaturedArticle() {
    return (
        <section className="overflow-hidden rounded-3xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm h-full">
            <Link href="/tutorial" className="grid md:grid-cols-[1.35fr_1fr] relative">
                <div className="w-full h-full bg-red-500 bg-(--container-background-sub) md:h-80 md:aspect-auto overflow-hidden">
                    <Image
                        src="/picture.png"
                        alt="まつりのおすすめ情報"
                        className="object-cover w-full h-auto"
                        width={600}
                        height={400}
                    />
                </div>
                <div className="absolute left-0 bg-gradient-to-r from-(--container-background) h-full w-3/5 md:static p-5">
                    <p className="text-xs font-bold tracking-[0.16em] text-(--app-theme)">FEATURED</p>
                    <h3 className="mt-3 text-2xl font-bold leading-tight text-(--app-theme-sub) sm:text-3xl">
                        ガイカレまつりへようこそ
                    </h3>
                    <p className="mt-4 leading-7 text-(--text-color-sub)">
                        おすすめの店舗や人気商品をチェックして、まつりをもっと楽しみましょう。
                    </p>
                </div>
            </Link>
        </section>
    )
}

function ProductGroups() {
    // !!!temp: 仮の商品グループ一覧
    const groups = ["飲食・スイーツ", "ワークショップ", "グッズ"];

    return (
        <section>
            <SectionHeading title="商品グループ" href="/store" />
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {groups.map((name, i) => (
                    <Link
                        key={i}
                        href="/store"
                        className="group overflow-hidden rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm relative"
                    >
                        <div className="relative aspect-square overflow-hidden bg-(--container-background-sub)">
                            <Image
                                src="/picture.png"
                                alt={name}
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                width={300}
                                height={300}
                            />
                        </div>
                        <div className="flex items-center justify-between gap-2 p-3 sm:p-4 absolute bottom-0 w-full bg-(--container-background)">
                            <h3 className="mt-1 font-bold leading-tight">{name}</h3>
                            <ChevronRight size={18} className="shrink-0 text-(--text-color-sub)" />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

function Products() {
    // !!!temp: 仮の商品一覧データ
    const products = [
        { name: "まつりカレー", description: "まつり限定のスパイシーカレー", price: 500 },
        { name: "季節のスイーツ", description: "甘くてやさしいデザート", price: 350 },
        { name: "オリジナルグッズ", description: "まつりの思い出に", price: 800 },
        { name: "ドリンクセット", description: "お食事と一緒にどうぞ", price: 250 },
    ];

    return (
        <section>
            <SectionHeading title="商品" href="/store" />
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {products.map((product) => (
                    <article
                        key={product.name}
                        className="flex gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 shadow-sm"
                    >
                        <Link href="/product" className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub) sm:size-28">
                            <Image
                                src="/picture.png"
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="112px"
                            />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between py-1">
                            <div>
                                <Link href="/product" className="font-bold hover:underline">
                                    {product.name}
                                </Link>
                                <p className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">
                                    {product.description}
                                </p>
                            </div>
                            <Price className="font-bold text-(--app-theme)">{String(product.price)}</Price>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

function SectionHeading({ title, href }: { title: string, href: string }) {
    return (
        <div className="flex items-end justify-between">
            <h2 className="text-xl font-bold text-(--app-theme-sub)">{title}</h2>
            <Link href={href} className="flex items-center gap-1 text-sm font-bold text-(--app-theme)">
                すべて見る
                <ChevronRight size={16} />
            </Link>
        </div>
    )
}