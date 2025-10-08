import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, Eye, EyeOff, Loader2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  signInWithGoogle,
  signInWithEmail,
  createAccountWithEmail,
  signInWithPhone,
  setupRecaptcha
} from "../lib/firebase";

export default function LoginPage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState<string | undefined>("");
  const [verificationCode, setVerificationCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Loading states
  const [googleLoading, setGoogleLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  // Google Authentication
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      toast({
        title: "Success!",
        description: "Signed in with Google successfully.",
      });
      // Redirect to booking page
      setLocation("/booking");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to sign in with Google.",
        variant: "destructive",
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  // Email Authentication
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setEmailLoading(true);
    try {
      const user = isSignUp 
        ? await createAccountWithEmail(email, password)
        : await signInWithEmail(email, password);
      
      toast({
        title: "Success!",
        description: `${isSignUp ? 'Account created' : 'Signed in'} successfully.`,
      });
      // Redirect to booking page
      setLocation("/booking");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Authentication failed.",
        variant: "destructive",
      });
    } finally {
      setEmailLoading(false);
    }
  };

  // Phone Authentication
  const handlePhoneAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    setPhoneLoading(true);
    try {
      if (!codeSent) {
        // Send verification code
        const recaptchaVerifier = setupRecaptcha('recaptcha-container');
        const result = await signInWithPhone(phone, recaptchaVerifier);
        setConfirmationResult(result);
        setCodeSent(true);
        toast({
          title: "Code Sent",
          description: "Verification code sent to your phone.",
        });
      } else {
        // Verify code
        if (!confirmationResult || !verificationCode) return;
        const user = await confirmationResult.confirm(verificationCode);
        toast({
          title: "Success!",
          description: "Phone number verified successfully.",
        });
        // Redirect to booking page
        setLocation("/booking");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Phone authentication failed.",
        variant: "destructive",
      });
    } finally {
      setPhoneLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sign in to your account to continue
          </p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center">Sign In</CardTitle>
            <CardDescription className="text-center">
              Choose your preferred sign-in method
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Google Sign In */}
            <Button
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full h-12 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200"
              data-testid="button-google-signin"
            >
              {googleLoading ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <SiGoogle className="w-5 h-5 mr-3 text-red-500" />
              )}
              Continue with Google
            </Button>

            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-white dark:bg-gray-800 px-2 text-sm text-gray-500">
                  or
                </span>
              </div>
            </div>

            {/* Tabs for Email and Phone */}
            <Tabs defaultValue="email" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="email" className="flex items-center gap-2" data-testid="tab-email">
                  <Mail className="w-4 h-4" />
                  Email
                </TabsTrigger>
                <TabsTrigger value="phone" className="flex items-center gap-2" data-testid="tab-phone">
                  <Phone className="w-4 h-4" />
                  Phone
                </TabsTrigger>
              </TabsList>

              {/* Email Tab */}
              <TabsContent value="email" className="space-y-4">
                <form onSubmit={handleEmailAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12"
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="h-12 pr-10"
                        data-testid="input-password"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-12 px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        data-testid="button-toggle-password"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setIsSignUp(!isSignUp)}
                      className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                      data-testid="link-toggle-signup"
                    >
                      {isSignUp ? "Already have an account?" : "Need an account?"}
                    </button>
                  </div>

                  <Button
                    type="submit"
                    disabled={emailLoading}
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200"
                    data-testid="button-email-submit"
                  >
                    {emailLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : null}
                    {isSignUp ? "Create Account" : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              {/* Phone Tab */}
              <TabsContent value="phone" className="space-y-4">
                <form onSubmit={handlePhoneAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <PhoneInput
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={(value) => setPhone(value || "")}
                      defaultCountry="US"
                      className="phone-input"
                      data-testid="input-phone"
                    />
                  </div>

                  {codeSent && (
                    <div className="space-y-2">
                      <Label htmlFor="verification-code">Verification Code</Label>
                      <Input
                        id="verification-code"
                        type="text"
                        placeholder="Enter 6-digit code"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        maxLength={6}
                        className="h-12 text-center text-lg tracking-widest"
                        data-testid="input-verification-code"
                      />
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={phoneLoading || (codeSent && !verificationCode)}
                    className="w-full h-12 bg-green-600 hover:bg-green-700 text-white transition-all duration-200"
                    data-testid="button-phone-submit"
                  >
                    {phoneLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : null}
                    {codeSent ? "Verify Code" : "Send Code"}
                  </Button>
                </form>

                {/* Recaptcha container - invisible */}
                <div id="recaptcha-container"></div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-gray-500 mt-8">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>

      {/* Custom styles for phone input */}
      <style>{`
        .phone-input input {
          height: 3rem !important;
          border: 1px solid rgb(229 231 235);
          border-radius: 0.375rem;
          padding: 0.75rem;
          font-size: 0.875rem;
          width: 100%;
        }
        .phone-input input:focus {
          outline: 2px solid rgb(59 130 246);
          outline-offset: 2px;
        }
        .dark .phone-input input {
          background-color: rgb(31 41 55);
          border-color: rgb(75 85 99);
          color: white;
        }
      `}</style>
    </div>
  );
}