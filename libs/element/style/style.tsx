export const Styles = {
    loading: "blur-[1px] animate-pulse",
    loadingText: "blur-[1px] animate-pulse min-h-lh"
}

function genStyleSwitcher<T extends Record<string, string>>(styles: T) {
    return function switcher(key: keyof T) {
        return styles[key] ? styles[key] : "";
    }
}

function genStyleToggle(trueClassName: string, falseClassName: string) {
    return function toggle(isTrue: boolean) {
        return isTrue ? trueClassName : falseClassName;
    }
}


genStyleSwitcher({
    test: "test-class",
    test2: "test-class2"
})("test")