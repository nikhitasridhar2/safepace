import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";

interface Profile {
  id: number;
  userId: number;
  name: string;
  major: string;
  year: string;
  subjects: string[];
  availability: Record<string, string[]>;
  bio: string | null;
}

export const Matches = (): JSX.Element => {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1]);
  
  // Get userId and userType from URL params or localStorage
  const userId = params.get("userId") || localStorage.getItem("userId");
  const userType = params.get("type") || localStorage.getItem("userType");

  const { data, isLoading } = useQuery<{ matches: Profile[] }>({
    queryKey: [`/api/matches?userId=${userId}&userType=${userType}`],
    enabled: !!userId && !!userType,
  });

  const getCommonDays = (availability: Record<string, string[]>) => {
    return Object.keys(availability).filter(day => 
      availability[day] && availability[day].length > 0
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

      <div className="flex flex-col gap-4 w-[320px] mb-6">
        <h2 className="text-white text-2xl font-semibold text-center">
          {userType === "student" ? "Available Helpers" : "Students Seeking Help"}
        </h2>

        {isLoading ? (
          <div className="text-white text-center">Loading matches...</div>
        ) : !data?.matches || data.matches.length === 0 ? (
          <div className="p-6 border border-[#d9d9d9] rounded-lg bg-[rgba(120,120,128,0.16)]">
            <p className="text-white text-center">No matches found with overlapping availability.</p>
          </div>
        ) : (
          data.matches.map((match) => (
            <div
              key={match.id}
              className="p-6 border border-[#d9d9d9] rounded-lg bg-[rgba(120,120,128,0.16)]"
              data-testid={`card-match-${match.id}`}
            >
              <h3 className="text-white text-xl font-semibold mb-2" data-testid={`text-name-${match.id}`}>
                {match.name}
              </h3>
              
              <div className="flex flex-col gap-2 text-white">
                <p data-testid={`text-major-${match.id}`}>
                  <span className="font-semibold">Major:</span> {match.major}
                </p>
                <p data-testid={`text-year-${match.id}`}>
                  <span className="font-semibold">Year:</span> {match.year}
                </p>
                
                <div>
                  <p className="font-semibold mb-1">
                    {userType === "student" ? "Skills:" : "Needs:"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {match.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-white/20 rounded text-sm"
                        data-testid={`tag-subject-${match.id}-${idx}`}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-semibold mb-1">Available Days:</p>
                  <div className="flex flex-wrap gap-2">
                    {getCommonDays(match.availability).map((day) => (
                      <span
                        key={day}
                        className="px-2 py-1 bg-white/20 rounded text-sm"
                        data-testid={`tag-day-${match.id}-${day}`}
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

                {match.bio && (
                  <p className="mt-2 text-sm" data-testid={`text-bio-${match.id}`}>
                    {match.bio}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
};
