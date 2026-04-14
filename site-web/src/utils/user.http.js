import { POST, GET } from './http';

const USER_URL = "users/";

async function signUp(username) {
    const response = await POST(`${USER_URL}signup`, { username: username });
    return !response.message;
}

async function isUsernameTaken(username) {
    const response = await GET(`${USER_URL}${username}`);
    return !!response.username;
}

export async function connectUser(username) {
    const isTaken = await isUsernameTaken(username);
    if (isTaken) return true;
    return signUp(username);
}



