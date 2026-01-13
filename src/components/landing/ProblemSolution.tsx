import { motion } from "framer-motion";
import { AlertCircle, Sparkles, CheckCircle } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Problem */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative p-8 rounded-3xl bg-destructive/5 border border-destructive/10"
          >
            <div className="absolute -top-4 left-6 px-4 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              The Problem
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mt-4 mb-4">
              Students miss opportunities due to scattered information
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0" />
                Internship deadlines pass by unnoticed
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0" />
                No clear roadmap for career development
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0" />
                Generic advice that doesn't fit individual goals
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0" />
                Overwhelming amount of resources to filter through
              </li>
            </ul>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative p-8 rounded-3xl bg-accent/5 border border-accent/10"
          >
            <div className="absolute -top-4 left-6 px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Our Solution
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mt-4 mb-4">
              One AI mentor, personalized for every student
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                Curated opportunities matching your profile
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                Personalized weekly and monthly action plans
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                AI mentor that understands your unique journey
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                Smart notifications for important deadlines
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
