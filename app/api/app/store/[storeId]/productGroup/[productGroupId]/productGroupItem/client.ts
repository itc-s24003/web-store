import { api_client_req } from "@/app/api/app/client";
import { AppAPI_store__storeId__productGroup__productGroupId_productGroupItem } from "./route";

export function add(storeId: string, productGroupId: string, productId: string) {
    return api_client_req<AppAPI_store__storeId__productGroup__productGroupId_productGroupItem, "POST">(`/api/app/store/${storeId}/productGroup/${productGroupId}/productGroupItem`, "POST", undefined, { productId });
}


export * from "./[productGroupItemId]/client";