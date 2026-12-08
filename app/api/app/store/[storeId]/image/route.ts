import { API_Route } from "@/libs/api/route";
import { app_api_map_gen, app_api_response } from "../../../api";
import { AppDB, AppDB_Types } from "@/libs/db";
import { AppAPI } from "@/libs/api";
import { NextResponse } from "next/server";
import { put } from "@vercel/blob";


export type AppAPI_store__storeId__image = app_api_map_gen<{
    POST: {
        req: {
            pathParams: "storeId",
            params: undefined,
            body: FormData
        },
        res: app_api_response<AppDB_Types["image"]["model"]>
    }
}>




export const {

} = API_Route<AppAPI_store__storeId__image>({
    POST: async (req, { params }) => {
        const storeId = (await params).storeId;
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.checkStaff(email, storeId);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isOwner || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        const file = (await req.formData()).get("file");
        if (!(file instanceof File)) return AppAPI.response.genError.BadRequest();

        const type = file.type;
        if (type !== "image/jpeg" && type !== "image/png")return AppAPI.response.genError.BadRequest();

        try {
            const blob = await put(crypto.randomUUID(), file, {
                access: "public",
                contentType: type
            })
            const image = await AppDB.image.add(blob.downloadUrl);
            return NextResponse.json({
                success: true,
                data: image
            })

        } catch (e) {
            return AppAPI.response.genError.ServerError()
            
        }
    }
})