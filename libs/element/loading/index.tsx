import { LoaderCircle } from "lucide-react";
import React from "react";


export function Loading({children, className, ...props}: React.JSX.IntrinsicElements["div"]) {
    return (
        <div {...props} className={[
            className,
            "size-full flex items-center justify-center",
        ].join(" ")}>
            <LoaderCircle className="mx-auto h-12 w-12 animate-spin" />
            {children}
        </div>
    )
}