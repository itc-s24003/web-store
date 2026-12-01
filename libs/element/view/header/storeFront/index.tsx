import Image from "next/image";

type Props = {
    storeName: string;
    imageSrc: string;
};

export function View_StoreFrontHeader({ storeName, imageSrc }: Props) {
    return (
        <section className="overflow-hidden rounded-3xl border border-(--container-background-sub)/50 bg-(--container-background) shadow-sm">
            <div className="relative min-h-44 h-50 md:h-64 w-full overflow-hidden bg-(--container-background-sub) sm:min-h-64">
                <Image
                    src={imageSrc}
                    alt="ストアのイメージ"
                    className="object-cover w-full"
                    width={800}
                    height={350}
                />
            </div>
            <h2 className="text-2xl font-bold text-(--text-color) p-4 sm:p-6">
                {storeName}
            </h2>
            <nav className="grid grid-cols-3 gap-2 border-t border-(--container-background-sub)/50 bg-(--background-sub) p-1.5">
                <div className="rounded-xl bg-(--app-theme-sub) p-3 text-center text-sm font-bold text-(--app-theme-text)">
                    ホーム
                </div>
                <div className="rounded-xl p-3 text-center text-sm font-bold text-(--text-color-sub)">
                    商品一覧
                </div>
                <div className="rounded-xl p-3 text-center text-sm font-bold text-(--text-color-sub)">
                    記事
                </div>
            </nav>
        </section>
    );
}
