import { Button } from "../../button";
import { Popup } from "../../popup";

export type Picker_Props = {
    title?: string,
    subtitle?: string,

    children?: React.ReactNode,

    hidden?: boolean,
    onCancel?: () => void,
    navigation?: (cancelButton: React.ReactNode) => React.ReactNode
}

export function Picker({ title, subtitle, children, hidden, onCancel, navigation }: Picker_Props) {


    const CancelButton = (
        <Button
            hidden={!onCancel}
            onClick={onCancel}
            className="shrink-0 rounded-lg border border-(--container-background-sub)/60 px-4 py-2 text-sm font-semibold text-(--text-color-sub) transition-colors hover:bg-(--background)"
        >
            キャンセル
        </Button>
    )
    
    
    
    return (
        <Popup
            hidden={hidden}
        >
            <section className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) text-(--text-color) shadow-2xl">
                <header className="flex items-start justify-between gap-4 border-b border-(--container-background-sub)/50 px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-lg font-bold sm:text-xl">{title}</h2>
                        <p className="mt-1 text-sm text-(--text-color-sub)">{subtitle}</p>
                    </div>
                    {
                        navigation ?
                        navigation(CancelButton) :
                        CancelButton
                    }
                </header>
                {children}
            </section>
        </Popup>
    )
}