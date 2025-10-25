import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocation } from "wouter";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const HelperProfile = (): JSX.Element => {
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [, setLocation] = useLocation();

  const toggleDay = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <main className="flex flex-col items-center w-[393px] h-[852px] bg-[linear-gradient(180deg,rgba(255,154,59,1)_0%,rgba(241,233,93,1)_100%)] overflow-y-auto">
      <div className="mt-[20px] mb-[20px]">
        <img
          className="w-[180px] h-[120px] object-cover shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)]"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />
      </div>

      <div className="flex flex-col gap-6 w-[320px] p-6 border border-[#d9d9d9] rounded-lg bg-[rgba(120,120,128,0.16)] mb-6">
        <h2 className="text-white text-xl font-semibold">Helper Profile</h2>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="skills" className="text-white text-base font-normal">
            What skills do you have to help students?
          </Label>
          <Textarea
            id="skills"
            placeholder="List your skills, expertise, or areas you can provide support in..."
            className="bg-white border-[#d9d9d9] text-base min-h-[100px]"
            data-testid="textarea-skills"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="experience" className="text-white text-base font-normal">
            Do you have any relevant experience? (Optional)
          </Label>
          <Textarea
            id="experience"
            placeholder="Share any relevant experience or background..."
            className="bg-white border-[#d9d9d9] text-base min-h-[100px]"
            data-testid="textarea-experience"
          />
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Label className="text-white text-base font-normal">
            When are you available to help during the week?
          </Label>
          <div className="flex flex-col gap-2">
            {DAYS.map((day) => (
              <div key={day} className="flex items-center gap-2">
                <Checkbox
                  id={day}
                  checked={selectedDays.includes(day)}
                  onCheckedChange={() => toggleDay(day)}
                  className="bg-white border-white"
                  data-testid={`checkbox-${day.toLowerCase()}`}
                />
                <Label
                  htmlFor={day}
                  className="text-white text-base font-normal cursor-pointer"
                >
                  {day}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Button 
          onClick={() => setLocation("/home?type=helper")}
          className="w-full bg-[#333333] border border-[#2c2c2c] text-white rounded-lg px-3 py-3 text-base font-normal"
          data-testid="button-complete-profile"
        >
          Finish
        </Button>
      </div>
    </main>
  );
};
