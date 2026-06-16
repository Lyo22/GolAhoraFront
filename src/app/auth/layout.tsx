import { CircleDot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <main className="flex min-h-svh w-full">
      {/* Form panel */}
      <div className="flex w-full flex-col px-6 py-8 md:w-1/2 lg:px-16">
        <Link href="/" className="flex items-center gap-2">

          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 8 8" className="size-6">
            <path d="M0 0h8v8H0z" fill="none" />
            <path fill="currentColor" d="M3 8q2.5-4 .5-3Q1 7 4 3L0 2q12-.5 6 2L4 8M2 7L1 8L0 7l1-1m4-5q2 2 1-1" />
          </svg>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            Gol Ahora
          </span>
        </Link>

        {children}

        <p className="text-center text-xs text-muted-foreground md:text-left">
          © 2026 TurfDesk. All rights reserved.
        </p>
      </div>

      {/* Visual panel */}
      <div className="relative hidden w-1/2 md:block">
        <Image
          src="/assets/images/soccer-field.png"
          alt="Aerial view of a floodlit soccer field at night"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-10">
          <p className="text-2xl font-semibold leading-tight text-balance text-foreground">
            Every pitch, every booking, in one place.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Track reservations, monitor occupancy, and grow your facility revenue
            with a dashboard built for game day.
          </p>
        </div>
      </div>
    </main>
  )
}
