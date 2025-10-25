import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const HelperProfile = (): JSX.Element => {
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [year, setYear] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const toggleDay = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const profileMutation = useMutation({
    mutationFn: async (profileData: any) => {
      const response = await apiRequest("POST", "/api/profiles/helper", profileData);
      return await response.json();
    },
    onSuccess: () => {
      const userId = localStorage.getItem("userId");
      setLocation(`/home?type=helper&userId=${userId}`);
    },
    onError: (error: any) => {
      toast({
        title: "Profile creation failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleFinish = () => {
    if (!name || !major || !year || !skills || selectedDays.length === 0) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast({
        title: "Error",
        description: "User session not found. Please register again.",
        variant: "destructive",
      });
      return;
    }

    // Convert selected days to availability object
    const availability: Record<string, string[]> = {};
    selectedDays.forEach(day => {
      availability[day] = ["Available"];
    });

    // Create subjects array from skills
    const subjects = skills.split(",").map(s => s.trim()).filter(s => s);

    profileMutation.mutate({
      userId: parseInt(userId),
      name,
      major,
      year,
      subjects,
      availability,
      bio: experience || skills,
    });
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
          <Label htmlFor="name" className="text-white text-base font-normal">
            Full Name
          </Label>
          <Input
            id="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white border-[#d9d9d9] text-base"
            data-testid="input-name"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="major" className="text-white text-base font-normal">
            Major
          </Label>
          <Input
            id="major"
            placeholder="Enter your major"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
            className="bg-white border-[#d9d9d9] text-base"
            data-testid="input-major"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="year" className="text-white text-base font-normal">
            Year
          </Label>
          <Input
            id="year"
            placeholder="e.g., Freshman, Sophomore, etc."
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-white border-[#d9d9d9] text-base"
            data-testid="input-year"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="skills" className="text-white text-base font-normal">
            What skills do you have to help students?
          </Label>
          <Textarea
            id="skills"
            placeholder="List your skills, expertise, or areas you can provide support in..."
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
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
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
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
          onClick={handleFinish}
          disabled={profileMutation.isPending}
          className="w-full bg-[#333333] border border-[#2c2c2c] text-white rounded-lg px-3 py-3 text-base font-normal"
          data-testid="button-complete-profile"
        >
          {profileMutation.isPending ? "Saving..." : "Finish"}
        </Button>
      </div>
    </main>
  );
};
