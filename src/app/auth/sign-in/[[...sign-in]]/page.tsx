import type { Metadata } from "next"
import { LoginForm } from "@/components/common/login-form"

export const metadata: Metadata = {
  title: "Sign in — TurfDesk",
  description: "Sign in to manage your soccer field reservations",
}

export default function SignInPage() {
  return (

        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="flex w-full max-w-sm flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground">
                Welcome back
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Sign in to manage field reservations, members and bookings.
              </p>
            </div>
            <LoginForm />
          </div>
        </div>

  )
}


