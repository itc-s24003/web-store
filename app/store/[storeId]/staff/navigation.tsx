import { NavigationContainer, NavigationItem } from "@/libs/element/layout/navigation"
import Link from "next/link"

type Props = {
    storeId: string
}

export function StoreStaffNavigation({ storeId }: Props) {
    return (
        <NavigationContainer>
            <NavigationItem href={`/store/${storeId}/staff/order`}>
                注文管理
            </NavigationItem>
            <NavigationItem href={`/store/${storeId}/staff/productGroup`}>
                商品グループ管理
            </NavigationItem>
            <NavigationItem href={`/store/${storeId}/staff/product`}>
                商品管理
            </NavigationItem>
            <NavigationItem href={`/store/${storeId}/staff/user`}>
                スタッフ管理
            </NavigationItem>
        </NavigationContainer>
    )
}
