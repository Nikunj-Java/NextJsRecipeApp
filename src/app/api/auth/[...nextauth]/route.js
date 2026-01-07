import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "read:user user:email",
        },
      }
    }),
  ],
  
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 // 1 days 
  },
  pages: {
    signIn: "/signin",
  },
});

export { handler as GET, handler as POST };
