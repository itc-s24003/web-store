export function AppLabel({ className, ...props }: React.JSX.IntrinsicElements["label"]) {
    return (
        <label
            {...props}
            className={`${className} inline-flex justify-center items-center gap-1 px-3 py-1 rounded-full text-sm`}
        />
    )
}


export function AppLabel_Primary({className, ...props}: React.JSX.IntrinsicElements["label"]) {
    return (
        <AppLabel
            {...props}
            className={`${className} bg-(--primary)/30 text-(--primary)`}
        />
    )
}


export function AppLabel_Secondary({className, ...props}: React.JSX.IntrinsicElements["label"]) {
    return (
        <AppLabel
            {...props}
            className={`${className} bg-(--secondary)/30 text-(--secondary)`}
        />
    )
}


export function AppLabel_Success({className, ...props}: React.JSX.IntrinsicElements["label"]) {
    return (
        <AppLabel
            {...props}
            className={`${className} bg-(--success)/30 text-(--success)`}
        />
    )
}


export function AppLabel_Warning({className, ...props}: React.JSX.IntrinsicElements["label"]) {
    return (
        <AppLabel
            {...props}
            className={`${className} bg-(--warning)/30 text-(--warning)`}
        />
    )
}


export function AppLabel_Error({className, ...props}: React.JSX.IntrinsicElements["label"]) {
    return (
        <AppLabel
            {...props}
            className={`${className} bg-(--error)/30 text-(--error)`}
        />
    )
}