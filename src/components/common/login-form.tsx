"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock, Eye, EyeOff } from "lucide-react"
import { useSignIn } from '@clerk/nextjs';
import { toast } from 'sonner';
import { useRouter } from "next/navigation";
import Link from "next/link"
import { OAuthStrategy } from "@clerk/types"


export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const { fetchStatus, signIn, errors: signInError } = useSignIn();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({
    email: '',
    password: '',
    general: '',
  });
 const router = useRouter();
  if (!signIn) return null;


  const signInWithGoogle = async (strategy: OAuthStrategy) => {
    return signIn
      .sso({
        strategy,
        redirectUrl: '/auth/sso-callback',
        redirectCallbackUrl: '/',
      })
      .then(({error}) => {
              if (error) {
            toast.error(error.longMessage ?? error.message);
          }
      })
      .catch((err: any) => {
        // See https://clerk.com/docs/guides/development/custom-flows/error-handling
        // for more info on error handling
        console.log(err.errors);
        console.error(err, null, 2);
      });
  };


    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (fetchStatus !== 'idle') return;
    setErrors({});
    setIsLoading(true);

    try {
      const signInAttempt = await signIn.password({
        identifier: emailAddress,
        password,
      });

      if (!signInAttempt.error ) {
      await signIn.finalize({
        navigate: async ({ decorateUrl }) => {
          router.push(decorateUrl("/"));
        },
       });
      toast.success("Login successful!");

} 

if (signInAttempt.error) {
  throw signInAttempt.error;
}
 

    } catch (err: any) {

      if (err.errors && err.errors.length > 0) {
        const clerkErrors = err.errors;

        clerkErrors.forEach((error: any) => {
          switch (error.code) {
            case 'strategy_for_user_invalid':
              setErrors((prev) => ({
                ...prev,
                general:
                  'This account only supports Google Sign In. Please use the "Continue with Google" button.',
              }));
              break;
            case 'form_password_length_too_short':
              setErrors((prev) => ({
                ...prev,
                password: 'Passwords must be 8 characters or more.',
              }));
              break;
            case 'form_password_pwned':
              setErrors((prev) => ({
                ...prev,
                password: 'Password is too weak.',
              }));
              break;
            case 'form_identifier_exists':
              setErrors((prev) => ({
                ...prev,
                email: 'Email address is taken. Please try another.',
              }));
              break;

              case 'form_param_format_invalid':
                              setErrors((prev) => ({
                ...prev,
                email: 'Email address is invalid. Please try again.',
              }));
                 break;
            default:
              setErrors((prev) => ({
                ...prev,
                general: error.message || 'Authentication failed',
              }));
          }
        });
      } else {
        setErrors({ general: 'An unexpected error occurred' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
 <>
     <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            placeholder="alex@turfdesk.com"
            autoComplete="email"
            value={emailAddress}
            className="pl-9"
             onChange={(e) => setEmailAddress(e.target.value)}
          />
         
        </div>
         {errors.email && (
                  <div className="text-sm text-red-600">{errors.email}</div>
                )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <a
            href="#"
            className="text-xs font-medium text-primary transition-colors hover:text-primary/80"
          >
            Forgot password?
          </a>
        </div>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="px-9"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

              {errors.password && (
                <div className="text-sm text-white">{errors.password}</div>
              )}

          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>


      <Button type="submit" className="w-full">
        Sign in
      </Button>
            {errors.general && (
              <div className="mt-2 text-sm text-red-600 text-center">
                {errors.general}
              </div>
            )}
            
      <p className="text-center text-sm text-muted-foreground">
        {"Don't have an account? "}
         <Link  className="font-medium text-primary transition-colors hover:text-primary/80" href={'/auth/sign-up'}>Sign up</Link>
      </p>
    </form>
         <div className="flex mt-3 items-center justify-center gap-4">
            {/* <Button
            
              variant="outline"
              className="cursor-pointer"
              onClick={() => signInWithGoogle('oauth_google')}
            >
              Continue with Google
            </Button>
           */}
   
          </div>
 
 </>
  )
}







