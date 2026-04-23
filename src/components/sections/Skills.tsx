// import { motion } from "framer-motion";
// import { skills } from "@/constants";
// import { Progress } from "@/components/ui/progress";
// import { useEffect, useState } from "react";

// /**
//  * Animated Progress Bar component
//  */
// function AnimatedProgress({ value, colorClass }: { value: number; colorClass: string }) {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const timer = setTimeout(() => setProgress(value), 500);
//     return () => clearTimeout(timer);
//   }, [value]);

//   return (
//     <div className="space-y-2">
//       <div className="flex justify-between text-sm font-medium">
//         <span className="text-muted-foreground">Proficiency</span>
//         <span className="text-foreground">{value}%</span>
//       </div>
//       <Progress value={progress} indicatorClassName={colorClass} className="h-2.5 bg-muted" />
//     </div>
//   );
// }

// /**
//  * Enhanced Skills section with percentage visualization.
//  */
// export function Skills() {
//   return (
//     <section id="skills" className="py-24 bg-muted/20">
//       <div className="container mx-auto px-4 md:px-6 text-center mb-16">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
//         >
//           Technical <span className="text-primary">Expertise</span>
//         </motion.h2>
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.1 }}
//           className="text-muted-foreground text-lg max-w-2xl mx-auto"
//         >
//           A quantitative breakdown of my technical skills across different domains of software engineering.
//         </motion.p>
//       </div>

//       <div className="container mx-auto px-4 md:px-6">
//         <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
//           {skills.map((category, i) => {
//             const Icon = category.icon;
//             // Map the text color to a background color for the progress indicator
//             const indicatorColorMap: Record<string, string> = {
//               "text-blue-500": "bg-blue-500",
//               "text-emerald-500": "bg-emerald-500",
//               "text-amber-500": "bg-amber-500",
//               "text-pink-500": "bg-pink-500",
//               "text-indigo-500": "bg-indigo-500",
//               "text-teal-500": "bg-teal-500",
//               "text-red-500": "bg-red-500"
//             };
//             const indicatorColor = indicatorColorMap[category.color] || "bg-primary";

//             return (
//               <motion.div
//                 key={category.category}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//                 className="p-8 rounded-3xl bg-background border border-border/50 shadow-sm hover:shadow-xl transition-all group"
//               >
//                 <div className="flex items-center gap-4 mb-10">
//                   <div className={`w-14 h-14 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors`}>
//                     <Icon className={`w-7 h-7 ${category.color}`} />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-bold">{category.category}</h3>
//                   </div>
//                 </div>

//                 <div className="space-y-10">
//                   {category.items.map((skill) => (
//                     <div key={skill.name} className="space-y-3">
//                       <div className="flex items-center justify-between">
//                         <span className="font-bold text-foreground">{skill.name}</span>
//                       </div>
//                       <AnimatedProgress value={skill.level} colorClass={indicatorColor} />
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
// components/sections/skills.tsx
import { motion } from "framer-motion";
import { skills } from "@/constants";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

/**
 * NEW: Updated Animated Progress Bar to match the image style:
 * 1. Percentage (%) is on the same line as the skill name.
 * 2. Reduced padding and height (h-2).
 * 3. Percentage is bold.
 */
function AnimatedProgress({
  value,
  colorClass,
}: {
  value: number;
  colorClass: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Start animation after a short delay
    const timer = setTimeout(() => setProgress(value), 300);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-2">
      {/* Skill Name and Percentage on one line */}
      <div className="flex justify-between items-center text-sm">
        {/* We move skill name rendering into the main map loop, 
            so this component only shows percentage now */}
        <span className="sr-only">Proficiency</span>
        <span className="font-bold text-foreground text-base">{value}%</span>
      </div>
      {/* Reduced height from h-2.5 to h-2 (make it smaller) */}
      <Progress
        value={progress}
        indicatorClassName={colorClass}
        className="h-2 bg-muted/30"
      />
    </div>
  );
}

/**
 * Enhanced Skills section with percentage visualization.
 */
export function Skills() {
  return (
    // reduced padding-y to make the section smaller (py-16 instead of py-24)
    <section id="skills" className="py-16 bg-muted/10">
      <div className="container mx-auto px-4 md:px-6 text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 15 }} // reduced y animation for size
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // Reduced font size from text-5xl to text-4xl (make it smaller)
          className="text-3xl md:text-4xl font-bold mb-3 tracking-tight"
        >
          Technical <span className="text-primary">Skills</span>{" "}
          {/* Title updated from 'Expertise' to 'Skills' to match image */}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          // reduced max-w and y padding to make it compact
          className="text-muted-foreground text-base max-w-xl mx-auto"
        >
          A quantitative breakdown of my technical skills across different
          domains of software engineering.
        </motion.p>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* KEY CHANGE: grid-cols-2 changed to lg:grid-cols-3 and ga-8/12 reduced to gap-6 (make it smaller and 3 columns) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, i) => {
            const Icon = category.icon;

            // Simplified mapping for only needed colors from the image
            const indicatorColorMap: Record<string, string> = {
              "text-emerald-500": "bg-emerald-500",
              "text-amber-500": "bg-amber-500",
              "text-blue-500": "bg-blue-500",
            };
            const indicatorColor =
              indicatorColorMap[category.color] || "bg-primary";

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                // Reduced padding (p-8 to p-6) and rounded corners (3xl to 2xl) (make it smaller)
                className="p-6 rounded-2xl bg-background/70 border border-border/40 shadow-sm hover:shadow-lg transition-all group backdrop-blur-sm"
              >
                {/* reduced mb-10 to mb-8 */}
                <div className="flex items-center gap-3 mb-8">
                  {/* reduced w-14/h-14 to w-12/h-12 and rounded 2xl to xl */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/5 transition-colors`}
                  >
                    <Icon className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <div>
                    {/* font size text-2xl reduced to text-lg/base to match image hierarchy */}
                    <h3 className="text-base font-bold uppercase tracking-wide text-foreground/80">
                      {category.category}
                    </h3>
                  </div>
                </div>

                {/* reduced space-y-10 to space-y-8 */}
                <div className="space-y-8">
                  {category.items.map((skill) => (
                    // reduced space-y-3 to space-y-2 (make it smaller)
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        {/* Title: Changed font-bold to font-semibold and reduced text to sm/base (make it smaller) */}
                        <span className="font-semibold text-sm tracking-tight text-foreground/90 uppercase">
                          {skill.name}
                        </span>

                        {/* NEW: Inserted percentage here, on the same line as the skill name */}
                        <span className="font-bold text-foreground text-base ${category.color}">
                          {skill.level}%
                        </span>
                      </div>

                      {/* NEW: Minimal AnimatedProgress (now ONLY renders the bar) */}
                      <Progress
                        value={skill.level}
                        indicatorClassName={indicatorColor}
                        className="h-2 bg-muted/20"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
