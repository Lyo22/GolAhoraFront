
import type { Metadata } from "next"
import SignUpForm from "@/components/common/sign-up-form"

export const metadata: Metadata = {
  title: "Sign up — TurfDesk",
  description: "Sign up to manage your soccer field reservations",
}

export default function SignUpPage() {
  return (
 
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="flex w-full max-w-sm flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground">
                Registrate en Gol Ahora
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Sign up to manage field reservations, members and bookings.
              </p>
            </div>
            <SignUpForm />
          </div>
        </div>

  )
}
