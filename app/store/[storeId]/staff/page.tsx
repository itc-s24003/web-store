import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { unauthorized } from "next/navigation";
import { PageView } from "./view";
import { connection } from "next/server";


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

    const store = AppDB.store.model.getCache(storeId);

    return <PageView store={store} storeId={storeId} />
}