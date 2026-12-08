import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { unauthorized } from "next/navigation";
import { PageView } from "./view";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";


export const instant = false;


export default async function Page({ params }: genNextRequestParams<"storeId">) {
    await connection();
    
    const { storeId } = await params;
    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();
    
    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) unauthorized();
    const allow = permission.isStaff || permission.isAdmin;
    if (!allow) unauthorized();


    const images = AppDB.image.store.model.get(storeId);
    const products = AppDB.product.store.edit.gets(storeId);
    
    return (
        <PageView storeId={storeId} images={images} products={products} />
    )
}