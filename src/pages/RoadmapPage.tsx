import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Calendar, Target, Sparkles, ChevronRight, BookOpen, Code, Users, Award } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Task {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  icon: any;
}

const weeklyTasks: Task[] = [
  { id: "1", title: "Complete LinkedIn profile optimization", category: "Networking", completed: true, icon: Users },
  { id: "2", title: "Solve 5 easy DSA problems on LeetCode", category: "Technical", completed: true, icon: Code },
  { id: "3", title: "Apply to Google STEP Internship", category: "Application", completed: false, icon: Target },
  { id: "4", title: "Watch system design basics video", category: "Learning", completed: false, icon: BookOpen },
  { id: "5", title: "Start portfolio project on GitHub", category: "Projects", completed: false, icon: Code },
  { id: "6", title: "Connect with 3 professionals on LinkedIn", category: "Networking", completed: false, icon: Users },
  { id: "7", title: "Research Microsoft Engage program", category: "Application", completed: false, icon: Target },
];

const monthlyMilestones = [
  { week: 1, title: "Foundation Week", tasks: ["Profile Setup", "Skill Assessment", "Goal Setting"], completed: true },
  { week: 2, title: "Application Sprint", tasks: ["Resume Polish", "Apply to 3 Internships", "Cover Letters"], completed: false, current: true },
  { week: 3, title: "Skill Building", tasks: ["Complete Certification", "Build Mini Project", "Practice DSA"], completed: false },
  { week: 4, title: "Network & Review", tasks: ["Mock Interviews", "Connect with Mentors", "Review Progress"], completed: false },
];

const aiTips = [
  "🎯 Focus on quality over quantity - 3 well-crafted applications beat 10 generic ones!",
  "💡 Your React skills are in high demand. Consider building a full-stack project to showcase.",
  "📅 The Microsoft Engage deadline is approaching. Start your application this week!",
  "🌟 You're making great progress! Keep the momentum going.",
];

const RoadmapPage = () => {
  const [tasks, setTasks] = useState<Task[]>(weeklyTasks);
  const [currentTip, setCurrentTip] = useState(0);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("studentProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % aiTips.length);
    }, 5000);

    return () => clearInterval(tipInterval);
  }, []);

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercentage = (completedTasks / tasks.length) * 100;

  return (
    <PageLayout>
      <div className="min-h-screen gradient-hero py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Career Roadmap
            </h1>
            <p className="text-lg text-muted-foreground">
              Personalized action plan to achieve your goals
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Weekly Progress */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      This Week's Tasks
                    </h2>
                    <p className="text-sm text-muted-foreground">January 13 - 19, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold gradient-text">{completedTasks}/{tasks.length}</p>
                    <p className="text-xs text-muted-foreground">Tasks completed</p>
                  </div>
                </div>

                <Progress value={progressPercentage} className="h-3 rounded-full mb-6" />

                <div className="space-y-3">
                  {tasks.map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      onClick={() => toggleTask(task.id)}
                      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
                        task.completed
                          ? "bg-accent/10 border border-accent/20"
                          : "bg-secondary/50 hover:bg-secondary/80"
                      }`}
                    >
                      <button className="shrink-0">
                        {task.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-accent" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            task.completed ? "text-muted-foreground line-through" : "text-foreground"
                          }`}
                        >
                          {task.title}
                        </p>
                        <span className="text-xs text-muted-foreground">{task.category}</span>
                      </div>
                      <task.icon
                        className={`w-5 h-5 ${
                          task.completed ? "text-accent/50" : "text-primary/50"
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* 30-Day Roadmap */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      30-Day Roadmap
                    </h2>
                    <p className="text-sm text-muted-foreground">Your monthly action plan</p>
                  </div>
                  <Calendar className="w-6 h-6 text-primary" />
                </div>

                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

                  <div className="space-y-6">
                    {monthlyMilestones.map((milestone, index) => (
                      <motion.div
                        key={milestone.week}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className={`relative pl-16 ${milestone.current ? "py-2" : ""}`}
                      >
                        {/* Timeline dot */}
                        <div
                          className={`absolute left-4 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            milestone.completed
                              ? "bg-accent border-accent"
                              : milestone.current
                              ? "bg-primary border-primary animate-pulse"
                              : "bg-card border-border"
                          }`}
                        >
                          {milestone.completed && (
                            <CheckCircle2 className="w-3 h-3 text-accent-foreground" />
                          )}
                        </div>

                        <div
                          className={`rounded-2xl p-4 ${
                            milestone.current
                              ? "bg-primary/5 border-2 border-primary/20"
                              : "bg-secondary/30"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-medium text-muted-foreground">
                              Week {milestone.week}
                            </span>
                            {milestone.current && (
                              <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="font-semibold text-foreground mb-2">{milestone.title}</h3>
                          <div className="flex flex-wrap gap-2">
                            {milestone.tasks.map((task) => (
                              <span
                                key={task}
                                className="px-2 py-1 rounded-lg bg-card text-xs text-muted-foreground"
                              >
                                {task}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* AI Tips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-foreground">AI Mentor Tips</h3>
                </div>

                <motion.div
                  key={currentTip}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-secondary/50 rounded-xl p-4"
                >
                  <p className="text-sm text-foreground">{aiTips[currentTip]}</p>
                </motion.div>

                <div className="flex justify-center gap-1.5 mt-4">
                  {aiTips.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentTip ? "bg-primary" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-3xl p-6"
              >
                <h3 className="font-display font-bold text-foreground mb-4">Your Progress</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Tasks Completed</span>
                    <span className="font-bold text-foreground">{completedTasks}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current Streak</span>
                    <span className="font-bold text-foreground">5 days 🔥</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Applications Sent</span>
                    <span className="font-bold text-foreground">3</span>
                  </div>
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card rounded-3xl p-6"
              >
                <h3 className="font-display font-bold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-between rounded-xl" asChild>
                    <a href="/mentor">
                      Talk to Mentor
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full justify-between rounded-xl" asChild>
                    <a href="/opportunities">
                      View Opportunities
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card rounded-3xl p-6 text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-warm flex items-center justify-center mx-auto mb-3">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Early Starter</h3>
                <p className="text-xs text-muted-foreground">Completed 2+ tasks in Week 1</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default RoadmapPage;
