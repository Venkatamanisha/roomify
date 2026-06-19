import puter from "@heyputer/puter.js";

export const SignIn = async () =>
    await  puter.auth.signIn();
export const SignOut = async () =>
    await  puter.auth.signOut();

export const GetCurrentUser = async () => {


    try {
        return await puter.auth.getUser();

    } catch {
        return null;
    }
}