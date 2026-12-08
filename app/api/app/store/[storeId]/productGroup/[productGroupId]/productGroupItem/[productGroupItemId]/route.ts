import { app_api_map_gen, app_api_response } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";

export type AppAPI_store__storeId__productGroup__productGroupId_productGroupItem__productGroupItemId = app_api_map_gen<{
    DELETE: {
        req: {
            pathParams: "storeId" | "productGroupId" | "productGroupItemId",
            params: undefined,
            body: undefined
        },
        res: app_api_response<undefined>
    }
}>




export const {
    DELETE
} = API_Route<AppAPI_store__storeId__productGroup__productGroupId_productGroupItem__productGroupItemId>({
    DELETE: async (req, { params }) => {
        const { storeId, productGroupId, productGroupItemId } = await params;
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.checkStaff(email, storeId);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isOwner || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        try {
            await AppDB.productGroupItem.productGroup.remove(storeId, productGroupId, productGroupItemId);
            return NextResponse.json({
                success: true,
                data: undefined
            })
            
        } catch (e) {
            console.error(e);
            return AppAPI.response.genError.ServerError();

        }
    }
})