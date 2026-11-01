import { Resend } from "resend"

const runtime = useRuntimeConfig()

export const resend = new Resend(runtime.resendApiKey)
