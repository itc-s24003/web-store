import { api_client_req } from "@/app/api/app/client";
import { AppAPI_store__storeId__staff__staffId } from "./route";

export function update(storeId: string, staffId: string, data: AppAPI_store__storeId__staff__staffId["PATCH"]["req"]["body"]) {
    return api_client_req<AppAPI_store__storeId__staff__staffId, "PATCH">(`/api/app/store/${storeId}/staff/${staffId}`, "PATCH", undefined, data);
}

export function remove(storeId: string, staffId: string) {
    return api_client_req<AppAPI_store__storeId__staff__staffId, "DELETE">(`/api/app/store/${storeId}/staff/${staffId}`, "DELETE", undefined, undefined);
}