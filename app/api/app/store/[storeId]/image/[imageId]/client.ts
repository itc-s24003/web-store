import { api_client_req } from "@/app/api/app/client";
import { AppAPI_store__storeId__image__imageId } from "./route";

export function remove(storeId: string, imageId: string) {
    return api_client_req<AppAPI_store__storeId__image__imageId, "DELETE">(`/api/app/store/${storeId}/image/${imageId}`, "DELETE", undefined, undefined);
}