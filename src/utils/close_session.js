export const closeSession = async (router) => {
    localStorage.removeItem("jwt");
    router.push("/");
}