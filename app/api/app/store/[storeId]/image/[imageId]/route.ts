import { app_api_map_gen, app_api_response } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";
import { success } from "zod";

export type AppAPI_store__storeId__image__imageId = app_api_map_gen<{
    DELETE: {
        req: {
            pathParams: "storeId" | "imageId",
            params: undefined,
            body: undefined,
        },
        res: app_api_response<undefined>
    }
}>

export const {

} = API_Route<AppAPI_store__storeId__image__imageId>({
    DELETE: async (req, { params }) => {
        const { storeId, imageId } = await params;
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.checkStaff(email, storeId);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isOwner || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        try {
            await AppDB.image.store.remove(imageId, storeId);
            return NextResponse.json({
                success: true,
                data: undefined
            })
            
        } catch (e) {
            return AppAPI.response.genError.ServerError();
        }
    }
})