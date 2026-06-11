//import { handlers } from "../../../../lib/auth";

//export const { GET, POST } = handlers;

/*import NextAuth from "next-auth";
import * as auth from "../../../../lib/auth";

const authOptions = (auth as any).authOptions ?? (auth as any).default ?? {};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }; */
import NextAuth from "next-auth";
import { authOptions } from "../../../../lib/auth";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }; 