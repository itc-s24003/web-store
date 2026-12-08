import { app_api_map_gen, app_api_response } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB, AppDB_Types } from "@/libs/db";
import { NextResponse } from "next/server";
import z from "zod";

export type AppAPI_store__storeId__productGroup__productGroupId_productGroupItem = app_api_map_gen<{
    POST: {
        req: {
            pathParams: "storeId" | "productGroupId",
            params: undefined,
            body: {
                productId: string
            }
        },
        res: app_api_response<AppDB_Types["productGroupItem"]["model"]>
    }
}>




const POST_BODY = z.object({
    productId: z.ulid()
})


export const {
    POST
} = API_Route<AppAPI_store__storeId__productGroup__productGroupId_productGroupItem>({
    POST: async (req, { params }) => {
        const { storeId, productGroupId } = await params;
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.checkStaff(email, storeId);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isOwner || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        const body = POST_BODY.safeParse(await req.json());
        if (!body.success) return AppAPI.response.genError.BadRequest();

        try {
            const productGroupItem = await AppDB.productGroupItem.productGroup.add(storeId, productGroupId, body.data.productId);
            return NextResponse.json({
                success: true,
                data: productGroupItem
            })
            
        } catch (e) {
            console.error(e);
            return AppAPI.response.genError.ServerError();

        }
    }
})