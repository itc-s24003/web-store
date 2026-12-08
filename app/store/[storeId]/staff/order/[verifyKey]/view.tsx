import { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout";
import { Content } from "@/libs/element/layout/content";
import { ContentWrapper } from "@/libs/element/layout/contentWrapper";
import { Navigation } from "@/libs/element/layout/navigation";
import { Styles } from "@/libs/element/style/style";
import { View_Header } from "@/libs/element/view/header";
import { View_StoreHeader } from "@/libs/element/view/header/store";
import { genPromiseProps } from "@/libs/element/view/type.gen";
import { Suspense, use } from "react";
import { StoreStaffNavigation } from "../../navigation";

type Props = {
    storeId: string,
    store: Promise<AppDB_Types["store"]["model"] | null>,
    orders: Promise<AppDB_Types["order"]["orderMin"][] | null>,
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ storeId, store, orders, user, ...base }: Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail="ORDER" navigation={<StoreStaffNavigation storeId={storeId} />}>
            <View_Header {...base} user={user} />
            <ContentWrapper>
                <Content>
                    <Suspense fallback={<View_StoreHeader.View store={undefined} />}>
                        <View_StoreHeader.PromiseView store={store} />
                    </Suspense>
                    <Suspense fallback={<View_Orders orders={undefined} />}>
                        <PromiseView_Orders orders={orders} />
                    </Suspense>
                </Content>
                <Navigation />
            </ContentWrapper>
        </AppLayout>
    )
}




type LoadingProps = {
    loadingClassName?: string
}

function LoadingDiv({ loadingClassName, ...props }: LoadingProps & React.JSX.IntrinsicElements["div"]) {
    return <div
        {...props}
        className={[
            props.children === undefined ? `${Styles.loading} ${loadingClassName}` : "",
            props.className
        ].join(" ")}
    />
}



type View_Orders_Props = {
    orders?: AppDB_Types["order"]["orderMin"][] | null
}

function View_Orders({ orders }: View_Orders_Props) {
    const isLoading = orders === undefined;
    const isNotFound = orders === null;
    
    return (
        <LoadingDiv loadingClassName="bg-gray-500">
            {
                isNotFound ?
                <div>注文はありません</div> :
                orders?.map(order => (
                    <div key={order.id} className="whitespace-pre">
                        {JSON.stringify(order, null, 2)}
                    </div>
                ))
            }
        </LoadingDiv>
    )
}


function PromiseView_Orders({ orders }: genPromiseProps<View_Orders_Props, "orders">) {
    const data = use(orders);

    return <View_Orders orders={data} />
}