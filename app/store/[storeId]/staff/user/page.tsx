import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { PageView } from "./view";
import { connection } from "next/server";


export const instant = false;


export default async function Page({ params }: genNextRequestParams<"storeId">) {
    await connection();
    
    const { storeId } = await params;
    const email = await AppAPI.session.getEmail();
    if (!email) return AppAPI.response.genError.Unauthorized();

    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) return AppAPI.response.genError.Unauthorized();
    const allow = permission.isOwner || permission.isAdmin;
    if (!allow) return AppAPI.response.genError.Forbidden();

    const staffs = AppDB.staff.store.edit.gets(storeId);

    return <PageView storeId={storeId} staffs={staffs} />
}