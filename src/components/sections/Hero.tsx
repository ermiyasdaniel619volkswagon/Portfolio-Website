import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Terminal, Sparkles, Zap } from "lucide-react";
import { personalInfo } from "@/constants";
import { useState } from "react";

/**
 * Hero component with toggle CV preview
 */
export function Hero() {
  const [showCV, setShowCV] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_70%)] -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/*  LEFT SIDE */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              <span>Available for work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[0.9]"
            >
              <div className="flex flex-col">
                <span className="text-5xl font-bold">Hi,</span>
                <span className="text-primary font-bold">
                  I'm Ermiyas Daniel
                </span>
              </div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10"
            >
              I'm {personalInfo.role}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Button
                size="lg"
                className="h-14 px-10 rounded-2xl gap-3 text-lg font-bold"
                asChild
              >
                <a href="#projects">
                  Explore Work <ArrowRight className="w-5 h-5" />
                </a>
              </Button>

              {/*  TOGGLE BUTTON */}
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 rounded-2xl gap-3 text-lg font-bold border-2"
                onClick={() => setShowCV(!showCV)}
              >
                {showCV ? "Hide CV" : "Show CV"}
                <Code className="w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16 flex items-center gap-8 text-muted-foreground/60"
            >
              {/* <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                <span className="font-mono text-sm">clean_code: true</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span className="font-mono text-sm">performance: 100</span>
              </div> */}
            </motion.div>
          </div>

          {/* RIGHT SIDE (ONLY WHEN CLICKED) */}
          {showCV && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden md:block"
            >
              <div className="w-full h-[600px] rounded-2xl overflow-hidden border shadow-xl">
                <iframe
                  src={personalInfo.resumeUrl}
                  title="CV Preview"
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
