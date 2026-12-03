import { api_url_param_gen } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { forbidden, unauthorized } from "next/navigation";
import { PageView } from "./view";
import { connection } from "next/server";

export const instant = false;

export default async function Page({ params }: api_url_param_gen<"storeId">) {
    await connection();
    
    const storeId = (await params).storeId;
    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    const permission = await AppAPI.permission.checkStaff(email, storeId);
    if (!permission) unauthorized();
    const allow = permission.isAdmin || permission.isStaff;
    if (!allow) forbidden();

    return (
        <PageView />
    )
}