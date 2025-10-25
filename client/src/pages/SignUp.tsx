import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useLocation } from "wouter";

export const SignUp = (): JSX.Element => {
  const [, setLocation] = useLocation();

  const handleDone = () => {
    setLocation("/register");
  };

  return (
    <main className="flex flex-col items-center w-[393px] h-[852px] bg-[linear-gradient(180deg,rgba(255,154,59,1)_0%,rgba(241,233,93,1)_100%)]">
      <div className="mt-[168px] mb-[32px]">
        <img
          className="w-[228px] h-[152px] object-cover shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)]"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />
      </div>

      <div className="flex flex-col gap-4 w-[320px] p-0 border border-[#d9d9d9] rounded-lg">
        <div className="flex flex-col gap-2 w-full px-6 pt-6">
          <Label htmlFor="university" className="text-white text-base font-normal">
            University
          </Label>
          <div className="relative">
            <Input
              id="university"
              type="text"
              placeholder="Search for your university..."
              className="bg-white border-[#d9d9d9] text-base pr-10"
            />
            <img
              src="/figmaAssets/arrow-down.png"
              alt="dropdown"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5"
            />
          </div>
        </div>
      </div>

      <Button 
        onClick={handleDone}
        className="mt-[129px] w-[272px] bg-[#333333] border border-[#2c2c2c] text-white rounded-lg px-3 py-3 text-base font-normal"
        data-testid="button-done"
      >
        Done
      </Button>

      <div className="mt-auto mb-[28px]">
        <Link href="/login" className="text-neutral-100 text-base">
          Already have an account? <span className="font-bold">Sign In</span>
        </Link>
      </div>
    </main>
  );
};
