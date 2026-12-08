import React from "react";
import Link from "next/link";
import { Home, Notebook, QrCode, ShoppingCart, User } from "lucide-react";

export function Navigation() {
    return (
        <nav className="bg-(--app-theme-background) px-3 pb-3 pt-2 sm:px-0 sm:py-1" aria-label="メインナビゲーション">
            <div
                className="relative mx-auto flex max-w-5xl items-end justify-between gap-1 rounded-[1.75rem] border border-(--app-theme-text)/10 bg-(--app-theme-background-sub)/80 p-2 backdrop-blur-md sm:items-center sm:gap-2 sm:rounded-2xl sm:p-0 sm:rounded-none"
            >
                <NavigationLink href="/" label="HOME">
                    <Home />
                </NavigationLink>
                <NavigationLink href="/cart" label="CART">
                    <ShoppingCart />
                </NavigationLink>
                <NavigationLink href="/verify" label="VERIFY" featured>
                    <QrCode />
                </NavigationLink>
                <NavigationLink href="/order" label="ORDER">
                    <Notebook />
                </NavigationLink>
                <NavigationLink href="/user" label="USER">
                    <User />
                </NavigationLink>
            </div>
        </nav>
    )
}


function NavigationLink({
    children,
    label,
    featured = false,
    ...props
}: {
    href: string;
    label: string;
    featured?: boolean;
    children: React.ReactElement<{ size?: number; strokeWidth?: number }>;
}) {
    return (
        <Link
            {...props}
            className={[
                "group relative flex h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-bold tracking-[0.12em] text-(--app-theme-text)/70 transition-all duration-200",
                "sm:bg-(--app-theme-background-sub) sm:py-1",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--app-theme)",
                "sm:h-full sm:flex-row sm:gap-2 sm:text-xs sm:rounded-none",
                featured
                    ? "-mt-7 h-[4.5rem] rounded-[1.5rem] bg-(--app-theme) hover:-translate-y-1 sm:mt-0 sm:h-full sm:max-w-auto sm:rounded-2xl sm:hover:-translate-y-0"
                    : "",
            ].join(" ")}
        >
            <span className={[
                "transition-transform duration-200 group-hover:-translate-y-0.5 sm:hidden",
                featured ? "scale-110" : "",
            ].join(" ")}>
                {children}
            </span>
            <span>{label}</span>
        </Link>
    )
}







export function AppNavigation() {
    return (
        <NavigationContainer>
            <NavigationItem href="/">
                <Home size={30}/>
                Home
            </NavigationItem>
            <NavigationItem href="/cart">
                <ShoppingCart size={30}/>
                Cart
            </NavigationItem>
            <NavigationItem href="/order">
                <Notebook size={30}/>
                Order
            </NavigationItem>
            <NavigationItem href="/verify">
                <QrCode size={30}/>
                Verify
            </NavigationItem>
            <NavigationItem href="/user">
                <User size={30}/>
                User
            </NavigationItem>
        </NavigationContainer>
    )
}




export function NavigationContainer({ className, ...props }: React.JSX.IntrinsicElements["div"]) {
    return (
        <div
            {...props}
            className={[className, "flex gap-1 md:gap-3 py-2 px-6 h-22 justify-center md:justify-start md:flex-col"].join(" ")}
        />
    )
}




export function NavigationItem({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="flex-1 flex flex-col md:flex-row md:p-4 md:gap-2 md:justify-start items-center justify-center rounded-lg md:border border-(--container-background-sub)">
            {children}
        </Link>
    )
}