import { api_client_req } from "@/app/api/app/client";
import { AppAPI_store__storeId__productGroup__productGroupId_productGroupItem__productGroupItemId } from "./route";

export function remove(storeId: string, productGroupId: string, productGroupItemId: string) {
    return api_client_req<AppAPI_store__storeId__productGroup__productGroupId_productGroupItem__productGroupItemId, "DELETE">(`/api/app/store/${storeId}/productGroup/${productGroupId}/productGroupItem/${productGroupItemId}`, "DELETE", undefined, undefined);
}