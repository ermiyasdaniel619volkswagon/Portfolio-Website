import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { experiences } from "@/constants";

/**
 * Experience component rendering a professional timeline.
 */
export function Experience() {
  return (
    <section id="experience" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center mb-20">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
        >
          Career Path
        </motion.span>
        <h2 className="text-4xl md:text-6xl font-black">
          My Development <span className="text-primary italic">Journey</span>
        </h2>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary/30 to-transparent -translate-x-1/2" />

        <div className="space-y-24">
          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            const isLeft = i % 2 !== 0;

            return (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  isLeft ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1 w-full md:w-auto">
                  <div
                    className={`p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl relative overflow-hidden group ${
                      isLeft ? "text-left md:text-right" : "text-left"
                    }`}
                  >
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div
                      className={`flex items-center gap-3 mb-4 ${
                        isLeft
                          ? "justify-start md:justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider">
                        <Calendar className="w-3 h-3" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black mb-2">{exp.title}</h3>
                    <p className="text-primary font-bold text-lg mb-4">
                      {exp.company}
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-4 md:relative md:left-auto md:translate-x-0 w-14 h-14 rounded-2xl bg-primary flex items-center justify-center z-10 -translate-x-1/2 md:-translate-x-0 shadow-[0_0_20px_rgba(var(--primary),0.5)] rotate-45 group-hover:rotate-[225deg] transition-transform duration-700">
                  <div className="-rotate-45 group-hover:-rotate-[225deg] transition-transform duration-700">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
