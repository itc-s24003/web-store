import { api_client_req } from "../../../client";
import { AppAPI_store__storeId__image } from "./route";

export function add(file: File, storeId: string) {
    const formData = new FormData();
    formData.append("file", file);
    return api_client_req<AppAPI_store__storeId__image, "POST">(`/store/${storeId}/image`, "POST", undefined, formData);
}


export * from "./[imageId]/client"