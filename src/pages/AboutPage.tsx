// File: src/pages/AboutPage.tsx

import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Languages,
  ChevronDown,
  Award,
  MapPin,
  Calendar,
} from "lucide-react";
import { useState } from "react";

const AboutPage = () => {
  const [showEducation, setShowEducation] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Profile Image and Bio Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-transparent rounded-full blur-2xl scale-125" />
              <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl bg-muted">
                <img
                  src={
                    imageError
                      ? "https://ui-avatars.com/api/?name=Dhanasekar+Venkatesan&size=300&background=0D9488&color=fff"
                      : "/Portfoliov/images/profile.jpg"
                  }
                  alt="Dhanasekar Venkatesan"
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 space-y-4 text-muted-foreground leading-relaxed"
          >
            <p className="text-base md:text-lg">
              Hello! I'm{" "}
              <span className="text-foreground font-medium">Dhanasekar</span>.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-justify">
              Cloud Manager with{" "}
              <span className="text-foreground font-medium">
                7+ years of experience
              </span>{" "}
              in IT, specializing in Cloud, DevOps, and Cybersecurity. I
              continuously learn new technologies and apply them to improve
              systems and deliver better results in my current role.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <Award className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs">10+ Certifications</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20">
                <MapPin className="h-3.5 w-3.5 text-secondary" />
                <span className="text-xs">Avadi, Chennai</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs">7+ Years Exp</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Education & Languages - Click to Expand Groups */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-xl bg-gradient-card border border-border overflow-hidden"
          >
            <button
              onClick={() => setShowEducation(!showEducation)}
              className="w-full flex items-center justify-between p-5 hover:bg-muted/20 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Education</h3>
                  <p className="text-xs text-muted-foreground">
                    Academic qualifications
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                  showEducation ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {showEducation && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 space-y-4">
                    <div className="border-t border-border/50 pt-4">
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-full min-h-[40px] bg-gradient-to-b from-primary to-primary/20 rounded-full" />
                          <div>
                            <p className="text-foreground font-medium">
                              Post Graduate in Electronics
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Sri Venkateswara Institute of Science and
                              Technology
                            </p>
                            <p className="text-xs text-primary mt-1">
                              Completed in 2016
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-full min-h-[40px] bg-gradient-to-b from-secondary to-secondary/20 rounded-full" />
                          <div>
                            <p className="text-foreground font-medium">
                              Diploma in Electronics & Telecommunication
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Jaya Polytechnic College
                            </p>
                            <p className="text-xs text-secondary mt-1">
                              Completed in 2011
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-full min-h-[40px] bg-gradient-to-b from-accent to-accent/20 rounded-full" />
                          <div>
                            <p className="text-foreground font-medium">
                              HSC (12th Standard)
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              St. Charles Hr. Sec. School, KG Kandigai,
                              Thiruttani
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-full min-h-[40px] bg-gradient-to-b from-muted-foreground to-muted-foreground/20 rounded-full" />
                          <div>
                            <p className="text-foreground font-medium">
                              SSLC (10th Standard)
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              St. Charles Hr. Sec. School, KG Kandigai,
                              Thiruttani
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Languages Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-xl bg-gradient-card border border-border overflow-hidden"
          >
            <button
              onClick={() => setShowLanguages(!showLanguages)}
              className="w-full flex items-center justify-between p-5 hover:bg-muted/20 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <Languages className="h-5 w-5 text-secondary" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Languages</h3>
                  <p className="text-xs text-muted-foreground">
                    Communication skills
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                  showLanguages ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {showLanguages && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5">
                    <div className="border-t border-border/50 pt-4">
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-foreground font-medium">
                              Tamil
                            </span>
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                              Native
                            </span>
                          </div>
                          <div className="w-full bg-muted/30 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full w-full" />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Read, Write, Speak (Mother Tongue)
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-foreground font-medium">
                              English
                            </span>
                            <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">
                              Professional
                            </span>
                          </div>
                          <div className="w-full bg-muted/30 rounded-full h-2">
                            <div className="bg-secondary h-2 rounded-full w-[90%]" />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Read, Write, Speak (Fluent)
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-foreground font-medium">
                              Telugu
                            </span>
                            <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
                              Basic
                            </span>
                          </div>
                          <div className="w-full bg-muted/30 rounded-full h-2">
                            <div className="bg-accent h-2 rounded-full w-[40%]" />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Speak Only (Conversational)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
