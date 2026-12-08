import { S_Layout } from "../comp/layout";
import { ChevronRight } from "lucide-react";
import { View_StoreFrontHeader } from "@/libs/element/view/header/storeFront";
import Image from "next/image";
import { S_Navigation } from "../comp/navigation";
import { Field } from "@/libs/element/field";

export function PageView() {
    return (
        <S_Layout title={"ストア名"} detail={"store"} toast={null} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full flex-col gap-6 p-4 pb-10 sm:p-6">
                {/* <View_StoreFrontHeader storeName="ストア名" imageSrc="/picture.png" /> */}

                <Field name={"おすすめ商品"} href="./product">
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                        {/* !!!temp: 仮のおすすめ商品一覧 */}
                        {[
                            { name: "まつりカレー", price: "500円" },
                            { name: "季節のスイーツ", price: "350円" },
                            { name: "オリジナルグッズ", price: "800円" },
                            { name: "ドリンクセット", price: "250円" },
                        ].map((product) => (
                            <article
                                key={product.name}
                                className="overflow-hidden rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) shadow-sm"
                            >
                                <div className="relative aspect-square overflow-hidden bg-(--container-background-sub)">
                                    <Image
                                        src="/picture.png"
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                </div>
                                <div className="p-3 sm:p-4">
                                    <h4 className="font-bold leading-tight text-(--text-color)">{product.name}</h4>
                                    <p className="mt-2 font-bold text-(--app-theme)">{product.price}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </Field>
            </div>
        </S_Layout>
    )
}