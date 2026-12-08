import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { PageView } from "./view";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";


export const instant = false;


export default async function Page({ params }: genNextRequestParams<"storeId" | "productGroupId">) {
    await connection();
    
    const { storeId, productGroupId } = await params;
    const email = await AppAPI.session.getEmail();
    if (!email) return AppAPI.response.genError.Unauthorized();

    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) return AppAPI.response.genError.Unauthorized();
    const allow = permission.isOwner || permission.isAdmin;
    if (!allow) return AppAPI.response.genError.Forbidden();

    const productGroup = AppDB.productGroup.store.edit.get(storeId, productGroupId);
    const images = AppDB.image.store.model.getCache(storeId);
    const products = AppDB.product.store.model.getCache(storeId);
    
    
    return <PageView storeId={storeId} productGroup={productGroup} images={images} products={products} />
}