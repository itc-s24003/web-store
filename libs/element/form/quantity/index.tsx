import { Minus, Plus, Trash } from "lucide-react"
import { Button } from "../../button"

type Props = {
    value: number,
    min?: number,
    max?: number,
    step?: number,
    onChange: (value: number) => void,
    disabled?: boolean,
    trashOnMin?: boolean
}

export function Quantity({value, min = 0, max = Infinity, step = 1, onChange, disabled = false, trashOnMin = false}: Props) {
    return (
        <div className="inline-flex items-center rounded-lg border border-(--app-theme-sub)/30 bg-(--background) p-1">
            <Button
                disabled={disabled}
                aria-label="数量を減らす"
                className="flex size-7 items-center justify-center rounded-md text-lg font-bold hover:bg-(--app-theme-sub)/10"
                onClick={() => {
                    if (value - step >= min) onChange(value - step);
                }}
            >
                {
                    value - step >= min ?
                    <Minus /> :
                    trashOnMin ? <Trash /> : <Minus />
                }
            </Button>
            <span className="min-w-10 text-center text-base font-bold">{value}</span>
            <Button
                disabled={disabled}
                aria-label="数量を増やす"
                className="flex size-7 items-center justify-center rounded-md text-lg font-bold hover:bg-(--app-theme-sub)/10"
                onClick={() => {
                    if (value + step <= max) onChange(value + step);
                }}
            >
                <Plus />
            </Button>
        </div>
    )
}