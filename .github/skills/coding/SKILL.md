---
name: coding
description: "コードの実装"
---


# コードの実装
APIの実装と呼び出しを行うクライアントの実装を行ってください。
dbの操作は、[AppDB](/libs/app/db/index.ts)を使用して行ってください。
dbの型や操作が足りないまたは、不明な場合は、実装を中止してください。



# APIの構成-サーバー
APIルート内の`route.ts`ファイルでは、APIのエンドポイントを定義します。
エンドポイントは、`[app_api_map_gen](/app/api/app/api.d.ts)`を使用してHTTPメソッドごとの共通の型定義を行う必要があります。  
```ts
import { app_api_map_gen, app_api_response } from "@app/api/app/api.d.ts";

// エンドポイントの型定義
export type AppAPI_store__storeId__product__productId = app_api_map_gen<{
    PATCH: {
        req: {
            pathParams: "storeId" | "productId",
            params: undefined,
            body: AppDB_Types["product"]["update"]
        },
        res: app_api_response<undefined>
    },
    DELETE: {
        req: {
            pathParams: "storeId" | "productId",
            params: undefined,
            body: undefined
        },
        res: app_api_response<undefined>
    }
}>
```


エンドポイントは、HTTPメソッドごとの型定義を行い`[API_Route](/libs/api/route/index.ts)`を使用して定義します。  
```ts
import { API_Route } from "@libs/api/route";

const PATCH_BODY = z.object({
    // ~~~
})

const PATCH_BODY_OWNER = z.object({
    // ~~~
})


// エンドポイントの公開
export const {
    PATCH
} = API_Route<AppAPI_store__storeId__product__productId>({
    PATCH: async (req, { params }) => {
        // 商品情報の更新にはログインが必要です。
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();
        
        const { storeId, productId } = await params;
        // 対象店舗のオーナーだけが商品を更新できるようにします。
        const permission = await AppAPI.permission.checkStaff(email, storeId)
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isStaff || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        // リクエスト本文に含まれる更新項目と値を検証します。
        const body = permission.isOwner || permission.isAdmin ? PATCH_BODY_OWNER.safeParse(await req.json()) : PATCH_BODY.safeParse(await req.json());

        if (!body.success) {
            return AppAPI.response.genError.BadRequest();
        }

        try {
            await AppDB.product.store.update(storeId, productId, body.data)
            return NextResponse.json({
                success: true,
                data: undefined
            })
        } catch (e) {
            return AppAPI.response.genError.ServerError()
        }
    },
    DELETE: async (req, { params }) => {
        // 商品の削除にはログインが必要です。
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();
        
        const { storeId, productId } = await params;
        
        // 対象店舗のオーナーまたは管理者だけが商品を削除できるようにします。
        const permission = await AppAPI.permission.checkStaff(email, storeId)
        if (!permission) return AppAPI.response.genError.Unauthorized();
        const allow = permission.isOwner || permission.isAdmin;
        if (!allow) return AppAPI.response.genError.Forbidden();

        try {
            await AppDB.product.store.remove(storeId, productId)
            return NextResponse.json({
                success: true,
                data: undefined
            })

        } catch (e) {
            return AppAPI.response.genError.ServerError()
            
        }
    }
})
```





# APIの構成-クライアント
APIルート内の`client.ts`ファイルでは、APIの呼び出しを行うためのクライアントを定義します。  
`client.ts`は`route.ts`とセットで作成します。
[api_client_req](/app/api/app/client.ts)を使用して`route.ts`で定義したエンドポイントの型の、APIの呼び出しを行う関数を定義します。  
```ts
import { api_client_req } from "@/app/api/app/client";
import { AppAPI_store__storeId__product__productId } from "./route";



export function update(storeId: string, productId: string, data: AppAPI_store__storeId__product__productId["PATCH"]["req"]["body"]) {
    return api_client_req<AppAPI_store__storeId__product__productId, "PATCH">(`/api/app/store/${storeId}/product/${productId}`, "PATCH", undefined, data);

}


export function remove(storeId: string, productId: string) {
    return api_client_req<AppAPI_store__storeId__product__productId, "DELETE">(`/api/app/store/${storeId}/product/${productId}`, "DELETE", undefined, undefined);

}

```



# APIの呼び出し-クライアント
[API_Client](/app/api/app/client.ts)を使用して、API本体の呼び出しを行ってください。
[useAPI](/libs/element/state/useAPI/index.ts)を使用して、APIをラップして呼び出しを行ってください。  
```ts
import { useAPI } from "@libs/element/state/useAPI";
import { API_Client } from "@/app/api/app/client";

// 呼び出し用のラッパー
const add = useAPI(async () => {
    if (!data) return;
    
    // API本体
    const res = await API_Client.cartItem.add(data.store.id, data.id, quantity);
})

// ~~~

// APIの呼び出し
<button onClick={() => add.request()}>
    // 呼び出しの状態
    {
        add.waiting ? "追加中..." : "カートに追加"
    }
</button>
```