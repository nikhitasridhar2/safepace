import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Home as HomeIcon, Newspaper, Users } from "lucide-react";
import { useLocation } from "wouter";

interface HomeProps {
  userType?: "student" | "helper";
}

export const Home = ({ userType = "student" }: HomeProps): JSX.Element => {
  const isStudent = userType === "student";
  const [location, setLocation] = useLocation();
  const params = new URLSearchParams(location.split("?")[1]);
  
  // Get userId from URL params or localStorage
  const userId = params.get("userId") || localStorage.getItem("userId");
  const actualUserType = params.get("type") || localStorage.getItem("userType") || userType;
  
  // Mock data for recommendations
  const recommendations = isStudent ? [
    { name: "Sarah Johnson", skills: "Mental Health Support, Study Techniques", availability: "Mon, Wed, Fri" },
    { name: "Mike Chen", skills: "Time Management, Career Guidance", availability: "Tue, Thu, Sat" },
    { name: "Emma Williams", skills: "Stress Management, Academic Planning", availability: "Mon, Tue, Thu" },
  ] : [
    { name: "Alex Rivera", needs: "Study Help, Test Anxiety", availability: "Mon, Wed, Fri" },
    { name: "Jamie Taylor", needs: "Career Advice, Time Management", availability: "Tue, Thu, Sun" },
    { name: "Jordan Smith", needs: "Mental Health Support", availability: "Mon, Tue, Sat" },
  ];

  return (
    <main className="flex flex-col w-[393px] h-[852px] bg-white">
      {/* Header with logo */}
      <div className="relative h-[76px] flex items-center justify-center" style={{ background: 'rgba(255,154,59,0.5)' }}>
        <img
          className="w-[110px] h-[73px] object-cover shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)]"
          alt="SafePace logo"
          src="/figmaAssets/safepace-logo.png"
        />
      </div>

      {/* Main content */}
      <ScrollArea className="flex-1 px-6 py-4">
        {/* Featured section */}
        <div 
          className="w-full h-[160px] rounded-lg mb-6 p-4 flex items-center justify-between"
          style={{ 
            background: 'linear-gradient(180deg, rgba(255,154,59,0.5) 0%, rgba(241,233,93,0.5) 100%)'
          }}
        >
          <div className="flex-1">
            <h2 className="text-black font-bold text-base mb-2">
              {isStudent ? "Find Your Perfect Helper" : "Help a Student Today"}
            </h2>
            <p className="text-black text-sm">
              {isStudent 
                ? "Connect with experienced helpers who can support you" 
                : "Make a difference in a student's life"}
            </p>
          </div>
          <div className="w-[128px] h-[128px] bg-white/30 rounded-lg"></div>
        </div>

        {/* Recommended section */}
        <h3 className="text-black font-bold text-base mb-4">
          {isStudent ? "Recommended Helpers for You" : "Students Who Need Your Help"}
        </h3>

        <div className="space-y-3 mb-6">
          {recommendations.map((person, index) => (
            <Card key={index} className="bg-gray-200 border-none" data-testid={`card-recommendation-${index}`}>
              <CardContent className="p-4">
                <h4 className="font-semibold text-base mb-1">{person.name}</h4>
                <p className="text-sm text-gray-700 mb-1">
                  {isStudent 
                    ? `Skills: ${'skills' in person ? person.skills : ''}` 
                    : `Needs: ${'needs' in person ? person.needs : ''}`}
                </p>
                <p className="text-sm text-gray-600">Available: {person.availability}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Other recommendations */}
        <h3 className="text-black font-bold text-base mb-4">
          {isStudent ? "More Helpers Available" : "More Students Seeking Help"}
        </h3>

        <div className="space-y-3 mb-20">
          <Card className="bg-gray-200 border-none h-[48px]" data-testid="card-other-1"></Card>
          <Card className="bg-gray-200 border-none h-[48px]" data-testid="card-other-2"></Card>
          <Card className="bg-gray-200 border-none h-[48px]" data-testid="card-other-3"></Card>
        </div>
      </ScrollArea>

      {/* Bottom navigation */}
      <div 
        className="h-[64px] flex items-center justify-around px-4"
        style={{ background: 'rgba(255,154,59,0.5)' }}
      >
        <button className="flex flex-col items-center gap-1" data-testid="nav-home">
          <div 
            className="w-14 h-8 flex items-center justify-center rounded-2xl"
            style={{ background: 'rgba(241,233,93,0.8)' }}
          >
            <HomeIcon className="w-6 h-6 text-orange-900" />
          </div>
          <span className="text-white text-xs font-medium">Home</span>
        </button>
        
        <button 
          className="flex flex-col items-center gap-1" 
          onClick={() => setLocation(`/matches?userId=${userId}&type=${actualUserType}`)}
          data-testid="nav-matches"
        >
          <Users className="w-6 h-6 text-white" />
          <span className="text-white text-xs font-medium">Matches</span>
        </button>
        
        <button className="flex flex-col items-center gap-1" data-testid="nav-messages">
          <Newspaper className="w-6 h-6 text-white" />
          <span className="text-white text-xs font-medium">Messages</span>
        </button>
      </div>
    </main>
  );
};
