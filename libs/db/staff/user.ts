import { db } from "../db";
import { models } from "./type";

export const detail = {
    get(email: string): Promise<models["detail"][]> {
        return db.staff.findMany({
            where: {
                user: {
                    email
                }
            },
            select: {
                id: true,
                isOwner: true,
                store: {
                    select: {
                        id: true,
                        name: true,
                        img: {
                            select: {
                                url: true
                            }
                        }
                    }
                }
            }
        })
    }
}