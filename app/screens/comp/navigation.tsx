import { Home, Notebook, QrCode, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";

export function S_Navigation() {
    return (
        <div className="flex gap-3 p-2 px-6 h-25 justify-center md:justify-start md:flex-col">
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
        </div>
    )
}



function NavigationItem({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="flex-1 flex flex-col md:flex-row md:p-4 md:gap-2 md:justify-start items-center justify-center text-gray-700 hover:bg-gray-200 bg-gray-100 rounded-lg">
            {children}
        </Link>
    )
}