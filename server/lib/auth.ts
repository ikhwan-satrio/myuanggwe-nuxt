import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import { username, organization } from "better-auth/plugins";
import { betterAuth } from "better-auth";
import { resend } from "./resend";

let betterAuthSecret: string;
let trustedOriginsList: string[];

try {
  const runtimeConfig = useRuntimeConfig();
  betterAuthSecret = runtimeConfig.betterAuthSecret || process.env.BETTER_AUTH_SECRET!;
  trustedOriginsList = ["http://localhost:3000", "myuanggwe-mobile://"];
} catch {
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
    enabled: true,
    requireEmailVerification: true,
  },
  emailVerification: {
    sendOnSignIn: true,
    sendOnSignUp: true,
    async sendVerificationEmail({ user, url }, _request) {
      try {
        await resend.emails.send({
          from: "MyUangGwe <onboarding@resend.dev>", // Ganti dengan domain Anda jika sudah verifikasi di Resend
          to: user.email,
          subject: "Verify your email",
          html: `
            <div>
              <h2>Welcome, ${user.name}!</h2>
              <p>Thank you for Sign Up!. Click button bellow here for verify your email:</p>
              <a href="${url}" style="padding: 10px 15px; background: #000; color: #fff; text-decoration: none; border-radius: 5px;">Verifikasi Email</a>
              <p>or copy-paste the link:</p>
              <p>${url}</p>
            </div>
          `,
        });
      } catch (error) {
        console.error("Gagal mengirim email verifikasi:", error);
        throw new Error("Gagal mengirim email verifikasi");
      }
    },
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
