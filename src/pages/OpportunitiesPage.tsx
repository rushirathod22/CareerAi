import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Briefcase, Trophy, GraduationCap, Calendar, ExternalLink, Sparkles } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const opportunities = [
  {
    id: 1,
    type: "internship",
    title: "Google STEP Internship 2026",
    company: "Google",
    domain: "Software Engineering",
    eligibility: "1st & 2nd Year Students",
    deadline: "January 31, 2026",
    daysLeft: 18,
    reason: "Your Python and problem-solving skills make you a strong candidate for Google's beginner-friendly internship program.",
    icon: Briefcase,
    color: "from-primary to-primary/80",
  },
  {
    id: 2,
    type: "hackathon",
    title: "Smart India Hackathon 2026",
    company: "Government of India",
    domain: "Multiple Domains",
    eligibility: "All Engineering Students",
    deadline: "February 15, 2026",
    daysLeft: 33,
    reason: "Based on your interest in startups, this hackathon offers great exposure to real-world problem solving.",
    icon: Trophy,
    color: "from-accent to-accent/80",
  },
  {
    id: 3,
    type: "scholarship",
    title: "AICTE Pragati Scholarship",
    company: "AICTE",
    domain: "Engineering",
    eligibility: "Female Students",
    deadline: "March 1, 2026",
    daysLeft: 47,
    reason: "This scholarship supports your educational journey and is perfect for students in your branch.",
    icon: GraduationCap,
    color: "from-destructive to-destructive/80",
  },
  {
    id: 4,
    type: "internship",
    title: "Microsoft Engage 2026",
    company: "Microsoft",
    domain: "Technology",
    eligibility: "2nd & 3rd Year Students",
    deadline: "February 28, 2026",
    daysLeft: 46,
    reason: "Your React and JavaScript skills align perfectly with Microsoft's web development projects.",
    icon: Briefcase,
    color: "from-primary to-primary/80",
  },
  {
    id: 5,
    type: "hackathon",
    title: "HackMIT 2026",
    company: "MIT",
    domain: "Technology & Innovation",
    eligibility: "All Undergraduates",
    deadline: "April 10, 2026",
    daysLeft: 87,
    reason: "Your machine learning interest and project experience make this a great opportunity to collaborate globally.",
    icon: Trophy,
    color: "from-accent to-accent/80",
  },
  {
    id: 6,
    type: "scholarship",
    title: "Google Generation Scholarship",
    company: "Google",
    domain: "Computer Science",
    eligibility: "CS/IT Students",
    deadline: "April 30, 2026",
    daysLeft: 107,
    reason: "Your academic performance and passion for technology make you eligible for this prestigious scholarship.",
    icon: GraduationCap,
    color: "from-destructive to-destructive/80",
  },
];

const OpportunitiesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [domainFilter, setDomainFilter] = useState("all");

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || opp.type === typeFilter;
    const matchesDomain = domainFilter === "all" || opp.domain.toLowerCase().includes(domainFilter.toLowerCase());
    return matchesSearch && matchesType && matchesDomain;
  });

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
              Opportunities For You
            </h1>
            <p className="text-lg text-muted-foreground">
              Curated internships, hackathons, and scholarships matched to your profile
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-4 mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search opportunities..."
                  className="pl-10 h-11 rounded-xl"
                />
              </div>
              <div className="flex gap-3">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-40 h-11 rounded-xl">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="internship">Internships</SelectItem>
                    <SelectItem value="hackathon">Hackathons</SelectItem>
                    <SelectItem value="scholarship">Scholarships</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={domainFilter} onValueChange={setDomainFilter}>
                  <SelectTrigger className="w-40 h-11 rounded-xl">
                    <SelectValue placeholder="Domain" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Domains</SelectItem>
                    <SelectItem value="software">Software</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>

          {/* Opportunity Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map((opp, index) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="glass-card rounded-3xl p-6 hover-lift group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${opp.color} flex items-center justify-center shadow-lg`}>
                    <opp.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                      opp.type === "internship"
                        ? "bg-primary/10 text-primary"
                        : opp.type === "hackathon"
                        ? "bg-accent/10 text-accent"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {opp.type}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {opp.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{opp.company}</p>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Domain:</span>
                    <span className="font-medium text-foreground">{opp.domain}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Eligibility:</span>
                    <span className="font-medium text-foreground">{opp.eligibility}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-foreground">{opp.deadline}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        opp.daysLeft <= 20
                          ? "bg-destructive/10 text-destructive"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      {opp.daysLeft} days left
                    </span>
                  </div>
                </div>

                {/* AI Reason */}
                <div className="bg-secondary/50 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-1 mb-1">
                    <Sparkles className="w-3 h-3 text-primary" />
                    <span className="text-xs font-semibold text-primary">Why this is for you</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{opp.reason}</p>
                </div>

                {/* Action */}
                <Button variant="outline" className="w-full rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Learn More
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>

          {filteredOpportunities.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">No opportunities found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default OpportunitiesPage;
