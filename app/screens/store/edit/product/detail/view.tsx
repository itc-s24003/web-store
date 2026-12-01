import { S_Layout } from "@/app/screens/comp/layout";
import { Button } from "@/libs/element/button";
import { Field } from "@/libs/element/field";

export function PageView() {
    return (
        <S_Layout title="商品編集" detail="商品情報">
            <Field name="商品情報" className="p-3 flex flex-col gap-3">
                <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                    商品名
                    <input
                        type="text"
                        className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none transition placeholder:text-(--text-color-sub)/50 focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                    商品説明
                    <textarea
                        className="min-h-36 w-full resize-y rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 py-3 text-base font-normal leading-6 text-(--text-color) shadow-sm outline-none transition placeholder:text-(--text-color-sub)/50 focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    />
                </label>
                <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        価格
                        <input
                            type="number"
                            className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        在庫数
                        <input
                            type="number"
                            className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) shadow-sm outline-none transition focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                </div>
                <div className="flex flex-col-reverse gap-3 pt-5 sm:flex-row sm:justify-between">
                    <Button
                        type="button"
                        className="rounded-lg border border-(--error)/30 px-5 py-3 font-bold text-(--error) transition-colors hover:bg-(--error)/5"
                    >
                        削除
                    </Button>
                    <Button
                        type="button"
                        className="rounded-lg bg-(--app-theme) px-6 py-3 font-bold text-(--app-theme-text) shadow-sm transition-opacity hover:opacity-90"
                    >
                        保存
                    </Button>
                </div>
            </Field>
        </S_Layout>
    )
}