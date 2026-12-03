import { AppDB_Types } from "@/libs/db"
import { Field } from "@/libs/element/field"
import { AppLayout, AppView } from "@/libs/element/layout"
import { Content } from "@/libs/element/layout/content"
import { ContentWrapper } from "@/libs/element/layout/contentWrapper"
import { AppNavigation, Navigation } from "@/libs/element/layout/navigation"
import { Loading } from "@/libs/element/loading"
import { View_Card_Product } from "@/libs/element/view/card/product"
import { View_Card_ProductGroup } from "@/libs/element/view/card/productGroup"
import { View_Header } from "@/libs/element/view/header"
import { View_StoreHeader } from "@/libs/element/view/header/store"
import { View_StoreFrontHeader } from "@/libs/element/view/header/storeFront"
import Image from "next/image"
import { Suspense, use } from "react"

type PageView_Props = {
    store: AppDB_Types["store"]["detail"],
    products: Promise<AppDB_Types["product"]["model"][]>,
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>,

    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
} & AppDB_Types["_custom"]["base"]["model"]

export function PgeView({ store, productGroups, products, ...base }: PageView_Props) {
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"store"} navigation={<AppNavigation />}>
            <div>
                <View_StoreFrontHeader store={store} />

                <Suspense fallback={<Loading />}>
                    <Ps store={store} products={products} />
                </Suspense>
                
                <Suspense fallback={<Loading />}>
                    <PGs store={store} productGroups={productGroups} />
                </Suspense>
            </div>
        </AppLayout>
    )
}




type Ps_Props = {
    store: AppDB_Types["store"]["detail"],
    products: Promise<AppDB_Types["product"]["model"][]>
}

function Ps({ store, products }: Ps_Props) {
    const data = use(products);

    return (
        data.length !== 0 &&
        <Field name={"商品"} href={`/store/${store.id}/product`}>
            <div>
                {
                    data.map((product, i) => (
                        <View_Card_Product key={product.id} product={product} />
                    ))
                }
            </div>
        </Field>
    )
}






type PGs_Props = {
    store: AppDB_Types["store"]["detail"],
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>
}


function PGs({ store, productGroups }: PGs_Props) {
    const data = use(productGroups);


    return (
        data.length !== 0 &&
        <Field name={"商品グループ"} href={`/store/${store.id}/productGroup`}>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {
                    data.map((productGroup, i) => (
                        <View_Card_ProductGroup key={productGroup.id} productGroup={productGroup} />
                    ))
                }
            </div>
        </Field>
    )
}