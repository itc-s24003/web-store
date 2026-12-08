import { api_url_param_gen, genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";
import { PageView } from "./view";

export const instant = false;

export default async function Page({ params }: api_url_param_gen<"storeId" | "productId">) {
    await connection();
    const email = await AppAPI.session.getEmail();
    if (!email) return AppAPI.response.genError.Unauthorized();

    const { storeId, productId } = await params;
    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) return AppAPI.response.genError.Unauthorized();
    const allow = permission.isOwner || permission.isAdmin;
    if (!allow) return AppAPI.response.genError.Forbidden();

    const images = AppDB.image.store.model.get(storeId);
    const product = AppDB.product.store.edit.get(storeId, productId);

    return <PageView storeId={storeId} images={images} product={product} />
}