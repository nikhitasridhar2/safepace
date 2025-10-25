import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export const Login = (): JSX.Element => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      const response = await apiRequest("POST", "/api/login", credentials);
      return await response.json();
    },
    onSuccess: (data: any) => {
      const { user } = data;
      // Store user info in localStorage (handle both camelCase and snake_case)
      const userType = user.userType || user.user_type;
      localStorage.setItem("userId", user.id.toString());
      localStorage.setItem("userType", userType);
      
      // Navigate to home page
      setLocation(`/home?type=${userType}&userId=${user.id}`);
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid username or password",
        variant: "destructive",
      });
    },
  });

  const handleSignIn = () => {
    if (!email || !password) {
      toast({
        title: "Missing fields",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }

    loginMutation.mutate({
      username: email,
      password,
    });
  };

  return (
    <main className="flex flex-col items-center w-[393px] h-[852px] bg-[linear-gradient(180deg,rgba(255,154,59,1)_0%,rgba(241,233,93,1)_100%)]">
      <div className="mt-[72px] mb-[32px]">
        <img
          className="w-[222px] h-[148px] object-cover shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)]"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />
      </div>

      <div className="flex flex-col gap-6 w-[320px] p-6 bg-[rgba(120,120,128,0.16)] border border-[#d9d9d9] rounded-lg">
        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="email" className="text-white text-base font-normal">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[#f2f2f7] border-white text-base"
            data-testid="input-email"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="password" className="text-white text-base font-normal">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-[#f2f2f7] border-[#d9d9d9] text-base"
            data-testid="input-password"
          />
        </div>

        <Button 
          onClick={handleSignIn}
          disabled={loginMutation.isPending}
          className="w-full bg-neutral-700 border border-[#232323] text-white rounded-lg px-3 py-3 text-base font-normal"
          data-testid="button-signin"
        >
          {loginMutation.isPending ? "Signing In..." : "Sign In"}
        </Button>

        <Link href="#" className="text-white text-base underline">
          Forgot password?
        </Link>
      </div>

      <div className="mt-auto mb-[41px]">
        <Link href="/signup" className="text-white text-base">
          Don't have an account? <span className="font-bold">Sign Up</span>
        </Link>
      </div>
    </main>
  );
};
