import { S_Layout } from "@/app/screens/comp/layout";
import { Button } from "@/libs/element/button";
import { Field } from "@/libs/element/field";

export function PageView() {
    return (
        <S_Layout title="商品グループ編集" detail="商品管理">
            <Field name="商品グループ情報" className="flex flex-col gap-4 p-3">
                <ProductGroup />
            </Field>
        </S_Layout>
    )
}


function ProductGroup() {
    return (
        <article className="flex flex-col gap-5 rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-(--text-color) shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                    商品グループ名
                    <input
                        type="text"
                        placeholder="グループ名を入力"
                        className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none placeholder:text-(--text-color-sub)/50"
                    />
                </label>
                <Button
                    type="button"
                    className="rounded-lg bg-(--app-theme) px-6 py-3 font-bold text-(--app-theme-text) shadow-sm"
                >
                    保存
                </Button>
            </div>
            <div className="flex flex-col gap-3 border-t border-(--container-background-sub)/60 pt-5">
                <h3 className="font-bold">商品一覧</h3>
                <div className="rounded-xl border border-dashed border-(--container-background-sub) px-4 py-8 text-center text-sm text-(--text-color-sub)">
                    商品はまだ登録されていません
                </div>
            </div>
            <Button
                type="button"
                className="w-full rounded-lg border border-(--app-theme)/40 px-5 py-3 font-bold text-(--app-theme) sm:w-fit"
            >
                商品を追加
            </Button>
        </article>
    )
}
