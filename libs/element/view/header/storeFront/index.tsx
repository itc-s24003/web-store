import { AppDB_Types } from "@/libs/db";
import Image from "next/image";
import Link from "next/link";

type Props = {
    store: AppDB_Types["store"]["model"],
};

export function View_StoreFrontHeader({ store }: Props) {
    return (
        <section className="overflow-hidden rounded-b-3xl border border-(--container-background-sub)/50 bg-(--container-background) shadow-sm">
            <div className="relative min-h-44 h-50 md:h-64 w-full overflow-hidden bg-(--container-background-sub) sm:min-h-64">
                {
                    store.img &&
                    <Image
                        src={store.img.url}
                        alt="ストアのイメージ"
                        className="object-cover w-full"
                        width={800}
                        height={350}
                    />
                }
                <h2 className="absolute left-0 bottom-0 bg-(--background) text-2xl font-bold text-(--text-color) p-2 sm:p-3">
                    {store.name}
                </h2>
            </div>
            <nav className="flex border-t border-(--container-background-sub)">
                <Link href={`/store/${store.id}`} className="flex-1 bg-(--background) flex items-center justify-center p-3 hover:bg-(--app-theme) hover:text-(--app-theme-text) transition-colors">
                    ホーム
                </Link>
                <Link href={`/store/${store.id}/product`} className="flex-1 bg-(--background) flex items-center justify-center p-3 hover:bg-(--app-theme) hover:text-(--app-theme-text) transition-colors">
                    商品一覧
                </Link>
                <Link href={`/store/${store.id}/page`} className="flex-1 bg-(--background) flex items-center justify-center p-3 hover:bg-(--app-theme) hover:text-(--app-theme-text) transition-colors">
                    記事
                </Link>
            </nav>
        </section>
    );
}
