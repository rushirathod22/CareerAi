import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, User, Briefcase, GraduationCap, Target } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestedPrompts = [
  "What internships should I apply for?",
  "What should I do this month?",
  "What skills should I focus on?",
  "Help me prepare for interviews",
];

const MentorPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("studentProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
    // Initial greeting
    setTimeout(() => {
      const name = savedProfile ? JSON.parse(savedProfile).fullName.split(" ")[0] : "there";
      setMessages([
        {
          id: "1",
          role: "assistant",
          content: `Hello ${name}! 👋 I'm your AI Career Mentor. I'm here to help you navigate your career journey.\n\nI can help you with:\n• Finding the right internships for your skills\n• Building a personalized roadmap\n• Preparing for interviews\n• Discovering hackathons and opportunities\n\nWhat would you like to explore today?`,
        },
      ]);
    }, 500);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const skills = profile?.skills?.join(", ") || "various skills";
    const goal = profile?.careerGoal || "career growth";
    const year = profile?.year || "college";

    if (userMessage.toLowerCase().includes("internship")) {
      return `Based on your skills in ${skills} and your ${year} status, here are my top recommendations:\n\n**🏢 Tech Internships**\n1. **Google STEP Internship** - Perfect for building foundational skills\n2. **Microsoft Engage** - Great for hands-on project experience\n3. **Goldman Sachs Engineering** - Excellent for finance + tech exposure\n\n**📝 Action Items:**\n• Update your resume highlighting ${skills}\n• Practice DSA on LeetCode (2 problems/day)\n• Apply before deadlines in January\n\nWould you like me to help you prepare for any of these?`;
    }

    if (userMessage.toLowerCase().includes("this month") || userMessage.toLowerCase().includes("do now")) {
      return `Here's your personalized **Weekly Action Plan** for January:\n\n**Week 1: Foundation**\n✅ Complete your LinkedIn profile optimization\n✅ Solve 10 easy DSA problems\n✅ Research 5 companies hiring for ${goal}\n\n**Week 2: Application**\n✅ Apply to 3 internships\n✅ Start a small project using ${skills}\n✅ Connect with 5 professionals on LinkedIn\n\n**Week 3: Skill Building**\n✅ Complete one online certification\n✅ Contribute to an open-source project\n✅ Practice mock interviews\n\nShall I break down any of these tasks further?`;
    }

    if (userMessage.toLowerCase().includes("skill")) {
      return `Great question! Based on your goal of "${goal}" and current skills (${skills}), here's what I recommend:\n\n**🎯 High Priority Skills:**\n1. **Data Structures & Algorithms** - Essential for all tech roles\n2. **System Design Basics** - Differentiates you in interviews\n3. **Communication** - Often overlooked but crucial\n\n**📚 Learning Resources:**\n• Striver's DSA Sheet (Free)\n• freeCodeCamp certifications\n• Coursera - "Learning How to Learn"\n\n**⏰ Suggested Timeline:**\n• 2 hours daily for skill practice\n• Weekend projects to apply learning\n\nWould you like specific resources for any of these?`;
    }

    if (userMessage.toLowerCase().includes("interview")) {
      return `Let's get you interview-ready! 💪\n\n**📋 Interview Prep Roadmap:**\n\n**Technical Rounds:**\n• Focus on ${skills} fundamentals\n• Practice 50 medium LeetCode problems\n• Know Big O complexity well\n\n**HR/Behavioral:**\n• Prepare STAR method stories\n• Research company values\n• Practice "Tell me about yourself"\n\n**🎯 Mock Interview Tips:**\n1. Think out loud\n2. Ask clarifying questions\n3. Test your solution with examples\n\n**Resources:**\n• Pramp (free mock interviews)\n• InterviewBit\n• GeeksforGeeks Interview Prep\n\nWant me to give you some practice questions?`;
    }

    return `That's a great question! Let me help you with that.\n\nBased on your profile (${profile?.degree || "your background"} student with skills in ${skills}), here's my advice:\n\n1. **Stay focused on your goal** of ${goal}\n2. **Build projects** that showcase your abilities\n3. **Network actively** - attend meetups and hackathons\n\nIs there something specific you'd like me to elaborate on? I can help with:\n• Internship recommendations\n• Skill development plans\n• Interview preparation\n• Hackathon suggestions`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: generateResponse(input),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMessage]);
  };

  return (
    <PageLayout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] flex">
        {/* Left Sidebar - Profile Summary */}
        <div className="hidden lg:block w-80 border-r border-border bg-card/50 p-6">
          <div className="sticky top-24">
            <h3 className="font-display font-bold text-lg text-foreground mb-4">
              Your Profile
            </h3>

            {profile ? (
              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                      <User className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{profile.fullName}</p>
                      <p className="text-xs text-muted-foreground">{profile.year}</p>
                    </div>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Education</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{profile.degree}</p>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-foreground">Skills</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.map((skill: string) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-destructive" />
                    <span className="text-sm font-medium text-foreground">Goal</span>
                  </div>
                  <p className="text-sm text-muted-foreground capitalize">
                    {profile.careerGoal?.replace("-", " ")}
                  </p>
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-4 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Complete your profile for personalized advice
                </p>
                <Button variant="outline" size="sm" asChild>
                  <a href="/profile">Set Up Profile</a>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-2xl ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-3xl rounded-br-lg px-5 py-3"
                        : "glass-card rounded-3xl rounded-bl-lg px-5 py-4"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-primary-foreground" />
                        </div>
                        <span className="text-xs font-semibold text-primary">AI Mentor</span>
                      </div>
                    )}
                    <div
                      className={`text-sm leading-relaxed whitespace-pre-wrap ${
                        message.role === "assistant" ? "text-foreground" : ""
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="glass-card rounded-3xl rounded-bl-lg px-5 py-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <span className="text-xs font-semibold text-primary">AI Mentor</span>
                  </div>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-primary/50"
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts */}
          {messages.length <= 1 && (
            <div className="px-6 pb-4">
              <div className="flex flex-wrap gap-2 justify-center">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 text-sm text-foreground transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-border bg-card/50 backdrop-blur-sm p-4">
            <div className="max-w-3xl mx-auto flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask your mentor anything..."
                className="flex-1 h-12 rounded-2xl bg-background border-border"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                variant="hero"
                size="icon"
                className="h-12 w-12 rounded-2xl"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default MentorPage;
