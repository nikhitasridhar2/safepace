import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export const Register = (): JSX.Element => {
  const [userType, setUserType] = useState<"student" | "helper">("student");
  const [university, setUniversity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const registerMutation = useMutation({
    mutationFn: async (userData: { username: string; password: string; userType: string; university: string }) => {
      const response = await apiRequest("POST", "/api/register", userData);
      return await response.json();
    },
    onSuccess: (data: any) => {
      // Store user ID in localStorage for profile creation
      localStorage.setItem("userId", data.user.id.toString());
      localStorage.setItem("userType", userType);
      
      if (userType === "student") {
        setLocation("/student-profile");
      } else {
        setLocation("/helper-profile");
      }
    },
    onError: (error: any) => {
      toast({
        title: "Registration failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleSignUp = () => {
    if (!email || !password || !confirmPassword || !university) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match",
        variant: "destructive",
      });
      return;
    }

    registerMutation.mutate({
      username: email,
      password,
      userType,
      university,
    });
  };

  return (
    <main className="flex flex-col items-center w-[393px] h-[852px] bg-[linear-gradient(180deg,rgba(255,154,59,1)_0%,rgba(241,233,93,1)_100%)]">
      <div className="mt-[5px] mb-[0px]">
        <img
          className="w-[228px] h-[152px] object-cover shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)]"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />
      </div>

      <div className="flex flex-col gap-0 w-[320px] mt-[0px] p-6 border border-[#d9d9d9] rounded-lg">
        <div className="flex flex-col gap-2 w-full mb-4">
          <Label htmlFor="university-reg" className="text-[#f5f5f5] text-base font-normal">
            University
          </Label>
          <div className="relative">
            <Input
              id="university-reg"
              type="text"
              placeholder="Search for your university..."
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="bg-white border-[#d9d9d9] text-base pr-10"
              data-testid="input-university"
            />
            <img
              src="/figmaAssets/arrow-down.png"
              alt="dropdown"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full mb-4">
          <Label htmlFor="email-reg" className="text-[#f3f3f3] text-base font-normal">
            Email
          </Label>
          <Input
            id="email-reg"
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[#f2f2f7] border-white text-base"
            data-testid="input-email"
          />
        </div>

        <div className="flex flex-col gap-2 w-full mb-4">
          <Label htmlFor="password-reg" className="text-[#f3f3f3] text-base font-normal">
            Password
          </Label>
          <Input
            id="password-reg"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white border-[#d9d9d9] text-base"
            data-testid="input-password"
          />
        </div>

        <div className="flex flex-col gap-2 w-full mb-4">
          <Label htmlFor="confirm-password" className="text-[#f3f3f3] text-base font-normal">
            Confirm Password
          </Label>
          <Input
            id="confirm-password"
            type="password"
            placeholder="Enter your Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="bg-white border-[#d9d9d9] text-base"
            data-testid="input-confirm-password"
          />
        </div>

        <div className="flex flex-col gap-2 w-full mb-4">
          <Label className="text-[#f3f3f3] text-base font-normal">
            I am a
          </Label>
          <div className="flex gap-2 w-full">
            <button
              type="button"
              onClick={() => setUserType("student")}
              className={`flex-1 px-4 py-3 rounded-lg text-base font-normal transition-colors ${
                userType === "student"
                  ? "bg-white text-black border-2 border-white"
                  : "bg-transparent text-white border-2 border-white"
              }`}
              data-testid="button-student"
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setUserType("helper")}
              className={`flex-1 px-4 py-3 rounded-lg text-base font-normal transition-colors ${
                userType === "helper"
                  ? "bg-white text-black border-2 border-white"
                  : "bg-transparent text-white border-2 border-white"
              }`}
              data-testid="button-helper"
            >
              Helper
            </button>
          </div>
        </div>

        <Button 
          onClick={handleSignUp}
          disabled={registerMutation.isPending}
          className="w-full bg-[#333333] border border-[#2c2c2c] text-white rounded-lg px-3 py-3 text-base font-normal mb-4"
          data-testid="button-signup"
        >
          {registerMutation.isPending ? "Signing Up..." : "Sign Up"}
        </Button>

        <Link href="#" className="text-[#f3f3f3] text-base underline">
          Forgot password?
        </Link>
      </div>

      <div className="mt-auto mb-[50px]">
        <Link href="/login" className="text-[#f3f3f3] text-base">
          Already have an account? <span className="font-bold">Sign In</span>
        </Link>
      </div>
    </main>
  );
};
