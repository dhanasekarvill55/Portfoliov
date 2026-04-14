// File: src/pages/NotFound.tsx

import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search, Terminal, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  const suggestedLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/about", label: "About", icon: Compass },
    { to: "/experience", label: "Experience", icon: Terminal },
    { to: "/projects", label: "Projects", icon: Search },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Animated 404 */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <h1 className="text-[120px] md:text-[160px] font-bold leading-none">
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                  404
                </span>
              </h1>
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Terminal className="h-32 w-32 md:h-40 md:w-40 text-primary" />
              </div>
            </div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Page Not Found
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-2">
              The page you're looking for doesn't exist or has been moved.
            </p>

            {/* Show attempted path */}
            <div className="inline-block px-4 py-2 rounded-full bg-muted/50 border border-border mb-6">
              <code className="text-sm font-mono text-primary">
                {location.pathname}
              </code>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
          >
            <Button asChild className="gap-2 shadow-lg shadow-primary/20">
              <Link to="/">
                <Home className="h-4 w-4" />
                Go to Homepage
              </Link>
            </Button>
            <Button variant="outline" asChild className="gap-2">
              <Link to="/experience">
                <Terminal className="h-4 w-4" />
                View Experience
              </Link>
            </Button>
            <Button variant="ghost" asChild className="gap-2">
              <button onClick={() => window.history.back()}>
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </button>
            </Button>
          </motion.div>

          {/* Suggested Pages */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-sm text-muted-foreground mb-4">
              You might be looking for:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {suggestedLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-card border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  >
                    <link.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Footer Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-xs text-muted-foreground/60 mt-16"
          >
            If you think this is a mistake, please{" "}
            <Link to="/contact" className="text-primary hover:underline">
              contact me
            </Link>
            .
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
