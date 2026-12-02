import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"
import { redirect } from "next/navigation"
import { cache } from "react"

export const userRequired = cache(async () => {
    const { isAuthenticated , getUser } = getKindeServerSession()

    const isUserAuthenticated = await isAuthenticated()

    if(!isUserAuthenticated) redirect("/api/auth/login");

    const user = await getUser();
    if (!user?.id) redirect("/api/auth/login");

    return {
        user,
        isUserAuthenticated,
    }
});
