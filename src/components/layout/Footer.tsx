import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              ED
            </span>
            <p className="text-muted-foreground text-sm text-center md:text-left max-w-xs">
              Computer Science Graduate & Junior Full-Stack Developer. Building
              modern web Apps.
            </p>
          </div>

          <div className="flex gap-6">
            {/* GitHub */}
            <a
              href="https://github.com/ermiyasdaniel619volkswagon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/ermiyas-daniel-51a6053a8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>

            {/* Email */}
            <a
              href="mailto:ermiyasdaniel619@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Ermiyas Daniel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
