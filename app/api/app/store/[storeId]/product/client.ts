import { api_client_req } from "../../../client";
import { AppAPI_store__storeId__product } from "./route";

export function add(storeId: string, data: AppAPI_store__storeId__product["POST"]["req"]["body"]) {
    return api_client_req<AppAPI_store__storeId__product, "POST">(`/api/app/store/${storeId}/product`, "POST", undefined, data);

}

export * from "./[productId]/client"