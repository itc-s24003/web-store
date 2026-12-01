import { Bell } from "lucide-react";

export function S_Header() {
    return (
        <div className="flex bg-white py-5 px-8 items-center text-black">
            <div className="flex-1 flex items-center gap-3">
                <div className="size-15 bg-red-500">
                    アイコン
                </div>
                <div>
                    <h1 className="text-lg font-bold">タイトルエリア</h1>
                    <p>詳細</p>
                </div>
            </div>
            <span className="size-fit p-1 border rounded-lg text-gray-600 border-gray-300 border-3">
                <Bell size={30}/>
            </span>
        </div>
    )
}