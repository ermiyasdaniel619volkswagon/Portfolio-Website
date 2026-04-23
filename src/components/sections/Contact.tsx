import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { personalInfo } from "@/constants";

/**
 * Contact section with a functional form.
 */
export function Contact() {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId === "your_service_id"
    ) {
      toast.error("Email service not configured. See README.");
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current!,
        publicKey,
      );
      toast.success("Message sent! I'll get back to you soon.");
      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
              Inquiry
            </span>
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9]">
              Start a <span className="text-primary italic">conversation.</span>
            </h2>
            <p className="text-muted-foreground text-xl mb-12 leading-relaxed">
              Whether you have a specific project in mind or just want to
              explore possibilities, I'm here to help you build something
              extraordinary.
            </p>

            <div className="space-y-8">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center gap-6 p-6 rounded-3xl bg-muted/30 border border-border/50 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-foreground text-lg">
                    Email Me
                  </h4>
                  <p className="text-muted-foreground">{personalInfo.email}</p>
                </div>
                <ArrowUpRight className="w-6 h-6 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <div className="flex gap-4">
                <div className="flex-1 flex items-center gap-4 p-6 rounded-3xl bg-muted/30 border border-border/50">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-black text-foreground text-lg">
                      Location
                    </h4>
                    <p className="text-muted-foreground">Remote / Worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2.5rem] bg-background border border-border/50 shadow-2xl relative"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="user_name" className="font-bold">
                    Full Name
                  </Label>
                  <Input
                    id="user_name"
                    name="user_name"
                    placeholder="Ermiyas Daniel"
                    required
                    className="h-14 bg-muted/20 border-border/50 rounded-xl px-6 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="user_email" className="font-bold">
                    Email Address
                  </Label>
                  <Input
                    id="user_email"
                    name="user_email"
                    type="email"
                    placeholder="ermiyasdaniel619@gmail.com"
                    required
                    className="h-14 bg-muted/20 border-border/50 rounded-xl px-6 focus:ring-primary/20"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="subject" className="font-bold">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Project Collaboration"
                  required
                  className="h-14 bg-muted/20 border-border/50 rounded-xl px-6 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="message" className="font-bold">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your vision..."
                  className="min-h-[160px] bg-muted/20 border-border/50 rounded-xl p-6 focus:ring-primary/20"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-14 rounded-xl gap-3 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
