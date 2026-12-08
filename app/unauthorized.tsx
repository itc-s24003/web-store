import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import Link from "next/link";

export default function PageView() {
    return (
        <AppLayout title={"ガイカレまつり"} detail="UNAUTHORIZED" navigation={<AppNavigation />}>
            <div className="">
            </div>
            <h1 className="">Unauthorized</h1>
            <p className="">
                ログインしていないためアクセスできません
            </p>
            <p className="">
                ログインしてから再度お試しください。
            </p>
            <Link
                href="/login"
                className="bg-(--app-theme) text-(--app-theme-text) p-3"
            >
                ログインページへ
            </Link>
        </AppLayout>
    )
}