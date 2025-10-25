import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";

export const Login = (): JSX.Element => {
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
            className="bg-[#f2f2f7] border-white text-base"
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
            className="bg-[#f2f2f7] border-[#d9d9d9] text-base"
          />
        </div>

        <Button className="w-full bg-neutral-700 border border-[#232323] text-neutral-700 rounded-lg px-3 py-3 text-base font-normal">
          Sign In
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
