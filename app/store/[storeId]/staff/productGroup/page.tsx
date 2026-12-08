import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { unauthorized } from "next/navigation";
import { connection } from "next/server";
import { PageView } from "./view";
import { AppDB } from "@/libs/db";



export const instant = false;


export default async function Page({ params }: genNextRequestParams<"storeId">) {
    await connection();
    
    const storeId = (await params).storeId;
    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) unauthorized();
    const allow = permission.isStaff || permission.isAdmin;
    if (!allow) unauthorized();

    const productGroups = AppDB.productGroup.store.min.gets(storeId);


    return (
        <PageView storeId={storeId} productGroups={productGroups} />
    )
}