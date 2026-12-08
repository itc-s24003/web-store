import { Bell, CalendarDays, ChevronRight, Megaphone, Store } from "lucide-react";
import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";

type Message = {
    title: string;
    category: string;
    date: string;
    description: string;
    unread: boolean;
    icon: typeof CalendarDays;
};

function MessageCard({ message }: { message: Message }) {
    const { title, category, date, description, unread, icon: Icon } = message;

    return (
        <article
            className={[
                "flex gap-3 rounded-2xl border bg-(--container-background) p-4 shadow-sm sm:gap-4 sm:p-5",
                unread ? "border-(--app-theme)/35" : "border-(--container-background-sub)/50",
            ].join(" ")}
        >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--app-theme)/10 text-(--app-theme) sm:size-12">
                <Icon size={21} />
            </div>
            <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-(--app-theme-sub)/8 px-2.5 py-1 text-xs font-semibold text-(--app-theme-sub)">
                        {category}
                    </span>
                    {unread && (
                        <span className="flex items-center gap-1.5 text-xs font-bold text-(--app-theme)">
                            <span className="size-1.5 rounded-full bg-(--app-theme)" />
                            未読
                        </span>
                    )}
                    <time className="ml-auto text-xs text-(--text-color-sub)">{date}</time>
                </div>
                <h4 className="mt-2 font-bold leading-snug">{title}</h4>
                <p className="mt-1.5 text-sm leading-6 text-(--text-color-sub)">{description}</p>
            </div>
            <ChevronRight className="mt-1 hidden shrink-0 text-(--text-color-sub) sm:block" size={18} />
        </article>
    );
}

export function PageView() {
    // !!!temp: 仮のお知らせ一覧データ
    const messages = [
        {
            title: "まつり開催のお知らせ",
            category: "イベント",
            date: "11月30日",
            description: "ガイカレまつりの開催情報を公開しました。日時や会場のご案内をご確認ください。",
            unread: true,
            icon: CalendarDays,
        },
        {
            title: "出店店舗が追加されました",
            category: "店舗情報",
            date: "11月28日",
            description: "新しい店舗が仲間入りしました。気になる商品をぜひチェックしてください。",
            unread: true,
            icon: Store,
        },
        {
            title: "アプリを快適にご利用いただくために",
            category: "お知らせ",
            date: "11月24日",
            description: "最新のお知らせや商品情報は、このページからいつでもご確認いただけます。",
            unread: false,
            icon: Megaphone,
        },
    ];

    return (
        <S_Layout title={"ガイカレまつり"} detail={"message"} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 p-5 pb-10 text-(--text-color)">
                <header className="flex flex-col gap-3">
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme-sub)/65">YOUR MESSAGES</p>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">お知らせ</h2>
                            <p className="mt-1 text-sm text-(--text-color-sub)">まつりからのお知らせをお届けします。</p>
                        </div>
                        <div className="flex items-center gap-2 rounded-full bg-(--app-theme)/10 px-3 py-2 text-sm font-bold text-(--app-theme)">
                            <Bell size={17} />
                            <span>未読 2件</span>
                        </div>
                    </div>
                </header>

                <section className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h3 className="text-lg font-bold text-(--app-theme-sub)">通知一覧</h3>
                            <p className="mt-1 text-sm text-(--text-color-sub)">最新のお知らせを掲載しています。</p>
                        </div>
                        <span className="text-sm font-semibold text-(--text-color-sub)">全3件</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-semibold text-(--text-color-sub)">フィルター</span>
                        <div className="flex items-center gap-1 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-1 text-sm font-semibold">
                            <span className="rounded-lg bg-(--app-theme) px-4 py-2 text-(--app-theme-text)">すべて</span>
                            <span className="rounded-lg px-4 py-2 text-(--text-color-sub)">未読</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        {messages.map((message) => (
                            <MessageCard key={message.title} message={message} />
                        ))}
                    </div>
                </section>
            </div>
        </S_Layout>
    )
}