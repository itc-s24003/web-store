import { genNextRequestParams } from "@/app/api/app/api";

export default async function Page({ params }: genNextRequestParams<"storeId">) {
    const storeId = (await params).storeId;
}