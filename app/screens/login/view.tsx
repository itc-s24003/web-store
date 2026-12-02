import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import Image from "next/image";

export function PageView() {
    return (
        <S_Layout title={"ガイカレまつり"} detail={"login"} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-lg flex-col justify-center gap-8 rounded-3xl  p-6 text-(--text-color)  sm:p-10">
                <section className="flex flex-col items-center gap-5">
                    <Image src="/logo_512.png" alt="" width={96} height={96} className="rounded-2xl" />
                    <div className="flex flex-col items-center gap-2">
                        <h2 className="text-2xl font-bold tracking-tight text-(--app-theme-sub)">ログイン</h2>
                        <p className="text-center text-sm text-(--text-color-sub)">Google アカウントでログインしてください。</p>
                    </div>
                </section>
                <section className="flex flex-col gap-5">
                    <div className="flex items-center justify-center gap-3 rounded-xl border-2 border-(--container-background-sub) bg-white p-4 font-semibold">
                        <span className="flex size-8 items-center justify-center text-xl font-bold text-[#4285F4]">G</span>
                        <span>Google アカウントでログイン</span>
                    </div>
                    <p className="text-center text-xs leading-5 text-(--text-color-sub)">ログインすると、利用規約とプライバシーポリシーに同意したことになります。</p>
                </section>
            </div>
        </S_Layout>
    )
}