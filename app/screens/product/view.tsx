import { S_Layout } from "../comp/layout";
import { S_Navigation } from "../comp/navigation";

export function PageView() {
    return (
        <S_Layout title={"ガイカレまつり"} detail={"products"} toast navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full flex-col gap-7 p-5 pb-10 text-(--text-color)">
                <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">PRODUCTS</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">商品一覧</h2>
                </div>
            </div>
        </S_Layout>
    )
}