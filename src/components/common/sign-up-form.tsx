'use client';

import { useSignUp } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useCreateProfile } from '@/features/usuarios/hooks/useUsuariosQueries';

import { toast } from 'sonner';
import { Calendar, Eye, EyeOff, Lock, LucideCalendar1, Mail, MapPin, Phone, User } from 'lucide-react';
import Link from 'next/link';

import { useAuth } from '@clerk/nextjs';

export default function SignUpForm() {
  const { signUp, fetchStatus } = useSignUp();
  const { isSignedIn, signOut } = useAuth();
  const [showPassword, setShowPassword] = useState(false)
  const [emailAddress, setEmailAddress] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [edad, setEdad] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
    name?: string;
    telefono?: string;
    direccion?: string;
    edad?: string;
  }>({
    email: '',
    password: '',
    general: '',
    name: '',
    telefono: '',
    direccion: '',
    edad: '',
  });
  const router = useRouter();
  const { mutate: createUserDb } = useCreateProfile()
  if (!signUp) return null;

  const validateForm = (values: { email: string; password: string, name: string, telefono: string, direccion: string, edad: string }) => {
    const newErrors: typeof errors = {};

    if (!values.email.trim()) {
      newErrors.email = 'Email is required.';
    }
    if (!values.name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!values.telefono.trim()) {
      newErrors.telefono = 'Telefono is required.';
    }
    if (!values.direccion.trim()) {
      newErrors.direccion = 'Direccion is required.';
    }
    if (!values.edad.trim()) {
      newErrors.edad = 'Edad is required.';
    }
    if (!values.password) {
      newErrors.password = 'Password is required.';
    } else if (values.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submission of the sign-up form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateForm({
      email: emailAddress,
      name: name,
      telefono: telefono,
      direccion: direccion,
      edad: edad,
      password: password,
    });

    if (!isValid) {
      return;
    }

    setIsLoading(true);
    if (isSignedIn) {
      await signOut();
    }
    // Start the sign-up process using the email and password provided
    try {
      const signUpAttempt = await signUp?.create({
        emailAddress,
        password,
      });
      if (signUpAttempt.error) {
        throw signUpAttempt.error;
      } else {
        await signUp.finalize({
          navigate: async ({ decorateUrl, session }) => {
            await createUserDb({
              data: {
                clerkId: session.user?.id,
                email: emailAddress,
                nombre: name,
                telefono: telefono,
                direccion: direccion,
                rol: 1,
               edad: Number(edad),
              }
            },
              {
                onSuccess: () => {
                  toast.success("Usuario registrado exitosamente")
                  router.push(decorateUrl("/"));
                  
                },
                onError: () => toast.error("No se puedo registrar el usuario")
              })
          }
        });
        // toast.success("Se envio codigo de confirmacion")

      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      if (err.errors && err.errors.length > 0) {
        const clerkErrors = err.errors;

        clerkErrors.forEach((error: any) => {
          switch (error.code) {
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




  // const signUpWith = async (strategy: OAuthStrategy) => {
  //   return signUp
  //     .sso({
  //       strategy,
  //       redirectUrl: '/auth/sso-callback',
  //       redirectCallbackUrl: '/',
  //     })
  //     .then((res) => {
  //       console.log(res);
  //     })
  //     .catch((err: any) => {
  //       // See https://clerk.com/docs/guides/development/custom-flows/error-handling
  //       // for more info on error handling
  //       console.log(err.errors);
  //       console.error(err, null, 2);
  //     });
  // };



  // // Handle the submission of the verification form
  // const handleVerify = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (fetchStatus == "fetching") return;
  //   setIsVerifying(true);

  //   try {
  //     // Use the code the user provided to attempt verification
  //     const signUpAttempt = await signUp.verifications.verifyEmailCode({
  //       code
  //     });

  //     // If verification was completed, set the session to active
  //     // and redirect the user
  //     if (!signUpAttempt.error) {
  //   await signUp.finalize({
  //           navigate: async ({ decorateUrl }) => {
  //                 const user = {
  //               email: emailAddress,
  //               nombre: emailAddress.split("@")[0],
  //               rol: "CLIENTE",
  //             }
  //               createUserDb({
  //                 user
  //               }, 
  //             {
  //               onSuccess:  router.push(decorateUrl("/")),
  //               onError: toast.error("No se puedo registrar el usuario")
  //             })
  //            }});



  //     } else {
  //       // If the status is not complete, check why. User may need to
  //       // complete further steps.
  //       console.error(JSON.stringify(signUpAttempt, null, 2));
  //     }
  //   } catch (err: any) {
  //     console.error('Error:', JSON.stringify(err, null, 2));
  //     if (err.errors && err.errors.length > 0) {
  //       const clerkErrors = err.errors;

  //       clerkErrors.forEach((error: any) => {
  //         switch (error.code) {
  //           case 'form_code_incorrect':
  //             setErrors((prev) => ({
  //               ...prev,
  //               general: 'Incorrect verification code',
  //             }));
  //             break;
  //           case 'verification_failed':
  //             setErrors((prev) => ({
  //               ...prev,
  //               general: 'Too many failed attempts',
  //             }));
  //             break;
  //           default:
  //             setErrors((prev) => ({
  //               ...prev,
  //               general: error.message || 'Authentication failed',
  //             }));
  //         }
  //       });
  //     } else {
  //       // Generic error handling
  //       setErrors({ general: 'An unexpected error occurred' });
  //     }
  //   } finally {
  //     setIsVerifying(false);
  //   }
  // };
  //  const handleResendCode = async () => {

  //     try {
  //       await signUp.verifications.sendEmailCode();

  //       setErrors({ general: '' });
  //       setSuccessMessage('Verification code sent');
  //     } catch (error) {
  //       console.error('Error resending code:', error);
  //       setErrors({
  //         general: 'Failed to resend verification code. Please try again.',
  //       });
  //     }
  //   };

  // Display the verification form to capture the OTP code
  // if (verifying) {
  //   return (
  //     <div className="flex min-h-screen items-center justify-center p-4 bg-background">
  //       <Card className="w-full max-w-md">
  //         <CardHeader className="space-y-1">
  //           <CardTitle className="text-2xl font-bold text-center">
  //             Verify your email
  //           </CardTitle>
  //           <CardDescription className="text-center">
  //             Enter the verification code sent to your email
  //           </CardDescription>
  //         </CardHeader>
  //         <CardContent>
  //           <form onSubmit={handleVerify} className="space-y-4">
  //             <div className="space-y-2">
  //               <Label htmlFor="code" className="flex items-center gap-2">
  //                 Verification code
  //               </Label>
  //               <Input
  //                 id="code"
  //                 name="code"
  //                 type="text"
  //                 placeholder="Enter 6-digit code"
  //                 value={code}
  //                 onChange={(e) => setCode(e.target.value)}
  //                 className="w-full h-12 text-lg text-center tracking-widest"
  //                 maxLength={6}
  //                 autoComplete="one-time-code"
  //               />
  //               {errors.general && (
  //                 <div className="text-sm text-red-600">{errors.general}</div>
  //               )}

  //               {successMessage && (
  //                 <div className="text-sm text-green-600">{successMessage}</div>
  //               )}
  //             </div>
  //             <div className="flex justify-center items-center space-x-2">
  //               <p className="text-sm text-muted-foreground">
  //                 Please check your email for the code.
  //               </p>
  //             </div>
  //             <Button
  //               type="submit"
  //               disabled={isVerifying || code.length !== 6}
  //               className="w-full h-12 text-lg font-semibold"
  //             >
  //               {isVerifying ? 'Verifying...' : 'Verify'}
  //             </Button>
  //           </form>

  //           <div className="mt-6 pt-4 border-t text-center">
  //             <p className="text-sm text-muted-foreground">
  //               Didn't receive the code?{' '}
  //               <button
  //                 type="button"
  //                 onClick={handleResendCode}
  //                 className="text-primary hover:underline font-medium"
  //               >
  //                 Resend code
  //               </button>
  //             </p>
  //           </div>
  //         </CardContent>
  //       </Card>
  //     </div>
  //   );
  // }



  return (

    <>
      <form
        className="flex w-full max-w-sm flex-col gap-5"
        onSubmit={handleSubmit}
      >

        <div className='flex gap-2'>
          <div className="flex flex-col gap-2">
            <Label htmlFor="nombre">Nombre</Label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="nombre"
                type="text"
                placeholder="Alex"
                autoComplete="name"
                value={name}
                className="pl-9"
                onChange={(e) => setName(e.target.value)}
              />

            </div>
            {errors.name && (
              <div className="text-sm text-red-600">{errors.name}</div>
            )}

          </div>


          <div className="flex flex-col gap-2">
            <Label htmlFor="telefono">Telefono</Label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="telefono"
                type="number"
                placeholder="2412221111"
                maxLength={10}
                value={telefono}
                className="pl-9"
                onChange={(e) => {
                  const value = e.target.value;
                  if (!value) return setTelefono("");
                  if (value.length > 10) return;
                  setTelefono(value);
                }}
              />

            </div>
            {errors.telefono && (
              <div className="text-sm text-red-600">{errors.telefono}</div>
            )}

          </div>
        </div>












        <div className='flex gap-2'>
          <div className="flex flex-col gap-2 flex-1">
            <Label htmlFor="direccion">Direccion</Label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="direccion"
                type="text"
                placeholder="Calle 123 #45-67"
                autoComplete="Direccion"
                value={direccion}
                className="pl-9"
                onChange={(e) => setDireccion(e.target.value)}
              />

            </div>
            {errors.direccion && (
              <div className="text-sm text-red-600">{errors.direccion}</div>
            )}

          </div>


          <div className="flex flex-col gap-2">
            <Label htmlFor="edad">Edad</Label>
            <div className="relative">
              <LucideCalendar1
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="edad"
                type="number"
                placeholder="25"
                maxLength={3}
                min={0}
                max={100}
                value={edad}
                className="pl-9"
                onChange={(e) => {
                  const value = e.target.value;
                  if (!value) return setEdad("");
                  if (value.length > 3) return;
                  setEdad(value);
                }}
              />

            </div>
            {errors.edad && (
              <div className="text-sm text-red-600">{errors.edad}</div>
            )}

          </div>
        </div>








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

          {errors.password && (
            <div className="text-sm text-red-600">{errors.password}</div>
          )}

        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Loading...' : 'Create account'}
        </Button>
        {errors.general && (
          <div className="mt-2 text-sm text-red-600 text-center">
            {errors.general}
          </div>
        )}

        <p className="text-center text-sm text-muted-foreground">
          {"Already have an account? "}
          <Link className="font-medium text-primary transition-colors hover:text-primary/80" href={'/auth/sign-in'}>Sign in</Link>
        </p>

        <div id="clerk-captcha" data-cl-theme="auto" data-cl-size="flexible" data-cl-language="es-ES" />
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
  );
}