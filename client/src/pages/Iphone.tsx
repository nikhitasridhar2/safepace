import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export const Iphone = (): JSX.Element => {
  return (
    <main className="flex flex-col items-center justify-center w-[393px] h-[852px] bg-[linear-gradient(180deg,rgba(255,154,59,1)_0%,rgba(241,233,93,1)_100%)]">
      <div className="flex flex-col items-center gap-8">
        <img
          className="w-[292px] h-[216px] object-cover"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />

        <div className="flex flex-col items-center gap-4">
          <Link href="/login">
            <Button className="relative inline-flex items-center justify-center gap-1 px-5 py-1.5 h-auto rounded-[1000px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-black text-[17px] overflow-hidden">
            <div className="absolute w-full h-full top-0 left-0 pointer-events-none">
              <img
                className="absolute w-[calc(100%_+_52px)] h-[calc(100%_+_52px)] top-[-26px] left-[-26px]"
                alt="Blur"
                src="/figmaAssets/blur-1.svg"
              />

              <div className="absolute w-full h-full top-0 left-0 rounded-[296px] bg-blend-color-dodge bg-[linear-gradient(0deg,rgba(247,247,247,1)_0%,rgba(247,247,247,1)_100%),linear-gradient(0deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.5)_100%),linear-gradient(0deg,rgba(51,51,51,1)_0%,rgba(51,51,51,1)_100%)]" />

              <div className="absolute w-full h-full top-0 left-0 bg-[#00000000] rounded-[296px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]" />
            </div>

            <span className="relative z-10 inline-flex h-9 items-center justify-center">
              Log In
            </span>
          </Button>
          </Link>

          <Link href="/signup">
            <Button className="relative inline-flex items-center justify-center gap-1 px-5 py-1.5 h-auto rounded-[1000px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-neutral-700 text-[17px] overflow-hidden">
            <div className="absolute w-full h-full top-0 left-0 pointer-events-none">
              <img
                className="absolute w-[calc(100%_+_52px)] h-[calc(100%_+_52px)] top-[-26px] left-[-26px]"
                alt="Blur"
                src="/figmaAssets/blur.svg"
              />

              <div className="absolute w-full h-full top-0 left-0 rounded-[296px] bg-blend-color-dodge bg-[linear-gradient(0deg,rgba(247,247,247,1)_0%,rgba(247,247,247,1)_100%),linear-gradient(0deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.5)_100%),linear-gradient(0deg,rgba(51,51,51,1)_0%,rgba(51,51,51,1)_100%)]" />

              <div className="absolute w-full h-full top-0 left-0 bg-[#00000000] rounded-[296px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]" />
            </div>

            <span className="relative z-10 inline-flex h-9 items-center justify-center">
              Sign Up
            </span>
          </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};
