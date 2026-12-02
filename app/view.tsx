"use client"


import { AppDB_Types } from "@/libs/db";
import { DefaultSystemTexts } from "@/libs/db/systemText/id";
import { Carousel } from "@/libs/element/carousel";
import { Container } from "@/libs/element/container";
import { Display_ProductGroup } from "@/libs/element/display/productGroup";
import { Field } from "@/libs/element/field";
import { AppLayout, AppView } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper";
import { AppNavigation, Navigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";
import { useAPI_UserDetailMin } from "@/libs/element/state/appAPI/userAPI_UserDetailMin";
import { useServiceWorker } from "@/libs/element/state/useServiceWorker";
import { useWebPush } from "@/libs/element/state/useWebPush";
import { View_Card_ProductGroup } from "@/libs/element/view/card/productGroup";
import { View_Header } from "@/libs/element/view/header";
import { View_Panel_ProductGroup } from "@/libs/element/view/panel/productGroup";
import { ChevronRight, Circle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use } from "react";


type PageView_Props = {
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>,
    customPages: Promise<AppDB_Types["customPage"]["model"][]>,
    products: Promise<AppDB_Types["product"]["model"][]>,
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>

} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ productGroups, customPages, products, user }: PageView_Props) {
    // const serviceWorker = useServiceWorker();
    // const webpush = useWebPush(() => {
    //     user.request()
    // })

    // if (!user.waiting && !webpush.waiting && user.user?.subscribe_hash && webpush.hash && webpush.hash !== user.user.subscribe_hash) {
    //     webpush.unsubscribe.request();
    // }
    
    
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"HOME"} navigation={<AppNavigation />}>
            <div className="mx-auto flex w-full flex-col gap-7 p-5 pb-10 text-(--text-color)">
                <div>
                    {/* <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">HOME</p> */}
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">ホーム</h2>
                </div>
                <Suspense fallback={<Loading />}>
                    <Promise_CustomPages customPages={customPages} />
                </Suspense>

                <Suspense fallback={<Loading />}>
                    <ProductGroups productGroups={productGroups} />
                </Suspense>

                <Suspense fallback={<Loading />}>
                    <Products products={products} />
                </Suspense>
            </div>
        </AppLayout>
    )
}


function Promise_CustomPages({ customPages }: {customPages: Promise<AppDB_Types["customPage"]["model"][]>}) {
    const pages = use(customPages);

    const showUI = pages.length > 1;
    
    return (
        pages.length === 0 ? <></> :
        <Carousel
            showIndicators={showUI}
            showNavigation={showUI}
            autoPlayInterval={5000}
            className="aspect-8/5 w-full sm:h-80 "
            navigationClassName="absolute sm:relative hidden sm:flex"
            navigationClassNameL="left-0 z-1"
            navigationClassNameR="right-0"
            autoHidden
        >
            {
                pages.map((page, i) => (
                    <section key={i} className="overflow-hidden rounded-3xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm h-full">
                        <Link href={`/page/${page.id}`} className="flex relative size-full">
                            <div className="w-full h-full bg-(--container-background-sub) md:h-80 md:aspect-auto overflow-hidden">
                                {
                                    page.img &&
                                    <Image
                                        src={page.img.url}
                                        alt={page.title}
                                        className="object-cover size-full"
                                        width={600}
                                        height={400}
                                    />
                                }
                            </div>
                            <div className="absolute left-0 bg-gradient-to-r from-(--container-background) h-full w-3/5 md:static p-5">
                                <h3 className="mt-3 text-2xl font-bold leading-tight text-(--app-theme-sub) sm:text-3xl">
                                    {page.title}
                                </h3>
                                <p className="mt-2 text-sm text-(--text-color-sub) sm:text-base">
                                    {page.description}
                                </p>
                            </div>
                        </Link>
                    </section>
                ))
            }
        </Carousel>
    )
}




type ProductGroups_Props = {
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>
}


function ProductGroups({ productGroups }: ProductGroups_Props) {
    const groups = use(productGroups);

    return (
        <section>
            <Field name={"商品グループ"} href="/productGroup">
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {groups.map((pg, i) => (
                        <Link
                            key={i}
                            href={`/productGroup/${pg.id}`}
                            className="group overflow-hidden rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm relative"
                        >
                            <div className="relative aspect-square overflow-hidden bg-(--container-background-sub)">
                                {
                                    pg.img &&
                                    <Image
                                        src={pg.img?.url}
                                        alt={pg.name}
                                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        width={300}
                                        height={300}
                                    />
                                }
                            </div>
                            <div className="flex items-center justify-between gap-2 p-3 sm:p-4 absolute bottom-0 w-full bg-(--container-background)">
                                <h3 className="mt-1 font-bold leading-tight">{pg.name}</h3>
                                <ChevronRight size={18} className="shrink-0 text-(--text-color-sub)" />
                            </div>
                        </Link>
                    ))}
                </div>
            </Field>
        </section>
    )
}




type Products_Props = {
    products: Promise<AppDB_Types["product"]["model"][]>
}

function Products({ products }: Products_Props) {
    const data = use(products);

    return (
        <section>
            <Field name={"商品"} href="/product">
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {
                        data.map((product) => (
                            <article
                                key={product.name}
                                className="flex gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 shadow-sm"
                            >
                                <Link href={`/product/${product.id}`} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub) sm:size-28">
                                    {
                                        product.img &&
                                        <Image
                                            src="/picture.png"
                                            alt={product.name}
                                            className="object-cover size-full"
                                            width={200}
                                            height={200}
                                        />
                                    }
                                </Link>
                                <div className="flex flex-1 flex-col justify-between py-1">
                                    <div>
                                        <Link href={`/product/${product.id}`} className="font-bold hover:underline">
                                            {product.name}
                                        </Link>
                                        <p className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">
                                            {product.description}
                                        </p>
                                    </div>
                                    <Price className="font-bold text-(--app-theme)">{String(product.price)}</Price>
                                </div>
                            </article>
                        ))
                    }
                </div>
            </Field>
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