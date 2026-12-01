import { ChevronRight } from "lucide-react";
import Link from "next/link";

type Props = {
    name: string;
    href?: string;
    label?: string;
    children?: React.ReactNode;
    className?: string;
}

export function Field({ name, href, label, children, className }: Props) {
    return (
        <section className={className}>
            <div className="flex items-end justify-between">
                <h3 className="text-xl font-bold text-(--app-theme-sub)">{name}</h3>
                {
                    href &&
                    <Link href={href} className="flex items-center gap-1 text-sm font-bold text-(--app-theme)">
                        {label ?? "すべて見る"}
                        <ChevronRight size={16} />
                    </Link>
                }
            </div>
            {children}
        </section>
    )
}