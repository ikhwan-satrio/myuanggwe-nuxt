import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import { username, organization } from "better-auth/plugins";
import { betterAuth } from "better-auth";

let betterAuthSecret: string;
let trustedOriginsList: string[];

try {
  const runtimeConfig = useRuntimeConfig();
  betterAuthSecret = runtimeConfig.betterAuthSecret || process.env.BETTER_AUTH_SECRET!;
  trustedOriginsList = ["http://localhost:3000", "myuanggwe-mobile://"];
} catch {
  // Fallback when executed via Better Auth CLI / outside Nuxt runtime
  betterAuthSecret = process.env.BETTER_AUTH_SECRET!;
  trustedOriginsList = ["http://localhost:3000", "myuanggwe-mobile://"];
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  appName: "myuanggwe-nuxt",
  trustedOrigins: trustedOriginsList,
  plugins: [
    organization({
      requireEmailVerificationOnInvitation: false,
    }),
    username()
  ],
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: false,
      }
    }
  },
  secret: betterAuthSecret,
  emailAndPassword: {
    enabled: true
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const member = await db.query.member.findFirst({
            where: (members, { eq }) => eq(members.userId, session.id ?? ""),
          })

          return {
            data: {
              ...session,
              ...(member?.organizationId && { activeOrganizationId: member?.organizationId }),
            },
          };
        },
      },
    },
  },
});
