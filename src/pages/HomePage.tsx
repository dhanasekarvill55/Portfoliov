// File: src/pages/HomePage.tsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Download,
  Mail,
  Phone,
  Terminal,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

// Custom LinkedIn Icon
const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Typing animation text
const typingTexts = [
  "Cloud Infrastructure",
  "DevOps & Security",
  "AWS & Azure",
  "Kubernetes",
];

const HomePage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [typingText, setTypingText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [imageError, setImageError] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Mouse parallax effect
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 8,
        y: (e.clientY / window.innerHeight - 0.5) * 8,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  // Typing animation effect
  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const deleteSpeed = 30;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && typingIndex < currentText.length) {
          setTypingText(currentText.substring(0, typingIndex + 1));
          setTypingIndex(typingIndex + 1);
        } else if (!isDeleting && typingIndex === currentText.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        } else if (isDeleting && typingIndex > 0) {
          setTypingText(currentText.substring(0, typingIndex - 1));
          setTypingIndex(typingIndex - 1);
        } else if (isDeleting && typingIndex === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % typingTexts.length);
        }
      },
      isDeleting ? deleteSpeed : typingSpeed,
    );

    return () => clearTimeout(timeout);
  }, [typingIndex, textIndex, isDeleting]);

  // Hide scroll hint after scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowScrollHint(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

        {/* Animated Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating Orbs */}
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-0 w-64 h-64 md:w-96 md:h-96 bg-primary/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-0 w-80 h-80 md:w-[450px] md:h-[450px] bg-secondary/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
        />

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4 sm:px-6 w-full">
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="order-2 lg:order-1"
              >
                {/* Terminal Prompt */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mb-3 md:mb-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                    <Terminal className="h-3 w-3 md:h-3.5 md:w-3.5 text-primary" />
                    <span className="font-mono text-primary text-[10px] md:text-xs">
                      <span className="text-accent">~$</span> whoami
                    </span>
                    <Sparkles className="h-2.5 w-2.5 md:h-3 md:w-3 text-yellow-400 animate-pulse" />
                  </div>
                </motion.div>

                {/* Name with Gradient */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-1 md:mb-2"
                >
                  <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                    Dhanasekar
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                    Venkatesan
                  </span>
                </motion.h1>

                {/* Animated Typing Text */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-2"
                >
                  <p className="text-lg md:text-xl text-primary/90 font-mono">
                    <span className="text-muted-foreground">
                      Specialized in{" "}
                    </span>
                    <span className="text-primary font-semibold">
                      {typingText}
                    </span>
                    <span className="animate-pulse ml-0.5">|</span>
                  </p>
                </motion.div>

                {/* Job Title */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="mb-3 md:mb-4"
                >
                  <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-foreground/90 flex flex-wrap items-center gap-x-2">
                    <span>Cloud Manager</span>
                    <span className="text-primary hidden sm:inline">|</span>
                    <span className="text-muted-foreground text-sm sm:text-base md:text-lg lg:text-xl">
                      AWS & Azure Certified
                    </span>
                  </h2>
                </motion.div>

                {/* Contact Info Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap gap-2 md:gap-2 mb-4 md:mb-5"
                >
                  <motion.a
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    href="tel:+917448301712"
                    className="flex items-center gap-1.5 md:gap-2 px-3 md:px-3 py-1.5 md:py-2 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all"
                  >
                    <Phone className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary" />
                    <span className="text-xs md:text-sm">+91 74483 01712</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    href="mailto:Dhanasekarvill5@gmail.com"
                    className="flex items-center gap-1.5 md:gap-2 px-3 md:px-3 py-1.5 md:py-2 rounded-lg bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 hover:border-secondary/40 transition-all"
                  >
                    <Mail className="h-3.5 w-3.5 md:h-4 md:w-4 text-secondary" />
                    <span className="text-xs md:text-sm">
                      Dhanasekarvill5@gmail.com
                    </span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://www.linkedin.com/in/dhanasekar-venkatesan-8b8571229"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 md:gap-2 px-3 md:px-3 py-1.5 md:py-2 rounded-lg bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 hover:border-accent/40 transition-all"
                  >
                    <LinkedinIcon />
                    <span className="text-xs md:text-sm">LinkedIn</span>
                  </motion.a>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="flex flex-col xs:flex-row flex-wrap gap-2"
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      variant="default"
                      className="w-full xs:w-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold gap-2 shadow-lg shadow-primary/20 text-sm"
                      asChild
                    >
                      <a
                        href="/Portfoliov/Dhanasekar Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="h-4 w-4" />
                        Download Resume
                      </a>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Link to="/contact">
                      <Button
                        variant="outline"
                        className="w-full xs:w-auto border-2 border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary gap-2 text-sm"
                      >
                        <Mail className="h-4 w-4" />
                        Get in Touch
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Right Column - Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                }}
                style={
                  !isMobile
                    ? { x: mousePosition.x, y: mousePosition.y }
                    : undefined
                }
                className="order-1 lg:order-2 flex justify-center items-center"
              >
                <div className="relative w-40 h-40 xs:w-48 xs:h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
                  {/* Glow Layers */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/10 rounded-full blur-2xl md:blur-3xl"
                  />
                  <div className="absolute inset-2 md:inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-xl md:blur-2xl" />

                  {/* Profile Image Container */}
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative w-full h-full rounded-full overflow-hidden border-3 md:border-4 border-primary/40 shadow-xl md:shadow-2xl bg-muted"
                  >
                    <img
                      src={
                        imageError
                          ? "https://ui-avatars.com/api/?name=Dhanasekar+Venkatesan&size=500&background=0D9488&color=fff&bold=true"
                          : "/Portfoliov/images/profile.jpg"
                      }
                      alt="Dhanasekar Venkatesan"
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  </motion.div>

                  {/* Floating particles around image */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        x: [0, Math.sin(i) * 20, 0],
                        y: [0, Math.cos(i) * 20, 0],
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5,
                      }}
                      className="absolute w-1.5 h-1.5 rounded-full bg-primary/30"
                      style={{
                        top: `${20 + i * 15}%`,
                        left: `${10 + i * 15}%`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <AnimatedScrollHint show={showScrollHint} onClick={scrollToContent} />
      </section>
    </div>
  );
};

// Scroll Hint Component
const AnimatedScrollHint = ({
  show,
  onClick,
}: {
  show: boolean;
  onClick: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: show ? 1 : 0 }}
    transition={{ delay: 1.5 }}
    className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
    onClick={onClick}
  >
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="flex flex-col items-center gap-1"
    >
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
        Scroll
      </span>
      <ChevronDown className="h-4 w-4 text-primary" />
    </motion.div>
  </motion.div>
);

export default HomePage;
