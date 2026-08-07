import Link from "next/link";


export function Logo() {
  return (
         <Link href="/" className="flex items-center gap-2">

          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 8 8" className="size-6">
            <path d="M0 0h8v8H0z" fill="none" />
            <path fill="currentColor" d="M3 8q2.5-4 .5-3Q1 7 4 3L0 2q12-.5 6 2L4 8M2 7L1 8L0 7l1-1m4-5q2 2 1-1" />
          </svg>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            Gol Ahora
          </span>
        </Link>
  )
}
