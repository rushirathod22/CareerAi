import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, GraduationCap, Target, ChevronRight, X, Plus } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const degrees = [
  "B.Tech - Computer Science",
  "B.Tech - Electronics",
  "B.Tech - Mechanical",
  "B.Tech - Civil",
  "B.Sc - Computer Science",
  "B.Sc - Physics",
  "B.Sc - Mathematics",
  "BBA",
  "B.Com",
  "BA - Economics",
  "Other",
];

const careerGoals = [
  { value: "internship", label: "Get an Internship", emoji: "💼" },
  { value: "research", label: "Research & Academia", emoji: "🔬" },
  { value: "job", label: "Full-time Job", emoji: "🎯" },
  { value: "startup", label: "Build a Startup", emoji: "🚀" },
];

const suggestedSkills = [
  "Python", "JavaScript", "React", "Machine Learning", "Data Analysis",
  "Java", "SQL", "Communication", "Leadership", "Problem Solving",
];

const ProfilePage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    degree: "",
    year: "",
    skills: [] as string[],
    careerGoal: "",
  });
  const [skillInput, setSkillInput] = useState("");

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skill),
    });
  };

  const handleSubmit = () => {
    // Store in localStorage for demo
    localStorage.setItem("studentProfile", JSON.stringify(formData));
    navigate("/mentor");
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.fullName.length >= 2;
      case 2:
        return formData.degree && formData.year;
      case 3:
        return formData.skills.length >= 1 && formData.careerGoal;
      default:
        return false;
    }
  };

  return (
    <PageLayout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center gradient-hero py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl"
        >
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step === currentStep
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : step < currentStep
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {step < currentStep ? "✓" : step}
                </div>
                {step < 3 && (
                  <div
                    className={`w-12 h-1 mx-2 rounded-full transition-all ${
                      step < currentStep ? "bg-accent" : "bg-secondary"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="glass-card rounded-3xl p-8 shadow-xl">
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center">
                    <User className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Let's get to know you
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Start with your basic information
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="mt-1.5 h-12 rounded-xl"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Academic Info */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl gradient-accent flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Your academics
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Tell us about your studies
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Degree / Branch</Label>
                    <Select
                      value={formData.degree}
                      onValueChange={(value) =>
                        setFormData({ ...formData, degree: value })
                      }
                    >
                      <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                        <SelectValue placeholder="Select your degree" />
                      </SelectTrigger>
                      <SelectContent>
                        {degrees.map((degree) => (
                          <SelectItem key={degree} value={degree}>
                            {degree}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Academic Year</Label>
                    <Select
                      value={formData.year}
                      onValueChange={(value) =>
                        setFormData({ ...formData, year: value })
                      }
                    >
                      <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                        <SelectValue placeholder="Select your year" />
                      </SelectTrigger>
                      <SelectContent>
                        {["1st Year", "2nd Year", "3rd Year", "4th Year"].map(
                          (year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Skills & Goals */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl gradient-warm flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Skills & Goals
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      What are you good at and where do you want to go?
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Skills */}
                  <div>
                    <Label>Your Skills</Label>
                    <div className="flex gap-2 mt-1.5">
                      <Input
                        placeholder="Add a skill..."
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addSkill(skillInput);
                          }
                        }}
                        className="h-10 rounded-xl flex-1"
                      />
                      <Button
                        type="button"
                        size="icon"
                        onClick={() => addSkill(skillInput)}
                        className="h-10 w-10 rounded-xl"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Selected Skills */}
                    {formData.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {formData.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
                          >
                            {skill}
                            <button
                              onClick={() => removeSkill(skill)}
                              className="hover:bg-primary/20 rounded-full p-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Suggested Skills */}
                    <div className="mt-3">
                      <p className="text-xs text-muted-foreground mb-2">
                        Suggested:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {suggestedSkills
                          .filter((s) => !formData.skills.includes(s))
                          .slice(0, 5)
                          .map((skill) => (
                            <button
                              key={skill}
                              onClick={() => addSkill(skill)}
                              className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-sm hover:bg-secondary/80 transition-colors"
                            >
                              + {skill}
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>

                  {/* Career Goal */}
                  <div>
                    <Label>Career Goal</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {careerGoals.map((goal) => (
                        <button
                          key={goal.value}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, careerGoal: goal.value })
                          }
                          className={`p-4 rounded-xl border-2 text-left transition-all ${
                            formData.careerGoal === goal.value
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <span className="text-2xl mb-2 block">
                            {goal.emoji}
                          </span>
                          <span className="font-medium text-sm text-foreground">
                            {goal.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="flex-1 h-12 rounded-xl"
                >
                  Back
                </Button>
              )}
              {currentStep < 3 ? (
                <Button
                  variant="hero"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={!isStepValid()}
                  className="flex-1 h-12 rounded-xl"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  variant="hero"
                  onClick={handleSubmit}
                  disabled={!isStepValid()}
                  className="flex-1 h-12 rounded-xl"
                >
                  Save & Meet Your Mentor
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default ProfilePage;
