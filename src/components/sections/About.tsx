import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { personalInfo } from "@/constants";

/**
 * About component that introduces the user's background and core values.
 */
export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group -translate-y-4"
          >
            <div className="relative aspect-[4/5] max-w-[340px] mx-auto rounded-[2rem] overflow-hidden border-4 border-primary/20 shadow-[0_20px_60px_rgba(0,0,0,0.35)] bg-muted group-hover:shadow-[0_25px_80px_rgba(0,0,0,0.5)] transition-all duration-500">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10 mix-blend-overlay group-hover:opacity-0 transition-all duration-500" />
            </div>

            {/* Decorative background elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full -z-10 blur-2xl group-hover:bg-primary/20 transition-colors" />
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-indigo-500/10 rounded-full -z-10 blur-xl" />
          </motion.div>

          {/* Text Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
              Discovery
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-8 text-foreground leading-[1.1]">
              Backend-focused <br />
              <span className="text-primary italic">Node.js & API.</span>
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              {personalInfo.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "Quick Learner",
                "Team Player",
                "Problem Solver",
                "Accessibility First",
              ].map((trait) => (
                <Badge
                  key={trait}
                  variant="secondary"
                  className="px-4 py-1.5 text-sm rounded-full border border-border"
                >
                  {trait}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
