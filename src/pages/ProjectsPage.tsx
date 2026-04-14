// File: src/pages/ProjectsPage.tsx

import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Shield,
  Plane,
  Sun,
  BookOpen,
  Building2,
  RefreshCw,
  X,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    icon: Plane,
    title: "Vista Aircraft Management",
    domain: "Airlines",
    role: "Cloud & DevOps Support Engineer",
    description:
      "Azure cloud infrastructure management for an aircraft management platform. Handled server configuration, maintenance, and managed application deployments through CI/CD pipelines. Ensured high availability and performance monitoring for critical airline operations.",
    responsibilities: [
      "Azure server configuration and maintenance",
      "Application deployment management using Git and DevOps pipelines",
      "Production support, monitoring, and issue resolution",
      "Application performance optimization and availability management",
    ],
    tech: ["Azure", "ASP.NET", "MS SQL Server", "Git", "DevOps Pipelines"],
    impact: [
      "99.9% uptime for critical airline operations",
      "Automated deployment process",
      "Enhanced monitoring capabilities",
    ],
  },
  {
    icon: Building2,
    title: "Resilink",
    domain: "Real Estate & Property Management",
    role: "Lead DevOps & Cloud Architect",
    description:
      "Complete cloud infrastructure and DevOps solution for an apartment-based enterprise website. Built scalable AWS architecture with AI-powered features, automated blue-green deployments, and comprehensive disaster recovery planning.",
    responsibilities: [
      "AWS infrastructure design with high availability and fault tolerance",
      "Blue-Green deployment strategy for zero-downtime updates",
      "AI integration using AWS AI services and Node.js backend",
      "Comprehensive monitoring with Grafana, Loki, and Prometheus",
      "Business Continuity Planning (BCP) and Disaster Recovery (DRP) setup",
      "Auto-deployment pipeline configuration with rollback capabilities",
    ],
    tech: [
      "React",
      "Node.js",
      "AWS",
      "AI Services",
      "Grafana",
      "Loki",
      "Prometheus",
      "Terraform",
      "Docker",
    ],
    impact: [
      "Zero downtime during production deployments",
      "99.99% system availability",
      "Full disaster recovery capability with 15-minute RTO",
      "40% reduction in infrastructure costs through optimization",
      "Real-time monitoring and alerting for all services",
    ],
    highlight: true,
  },
  {
    icon: Sun,
    title: "PowerFound",
    domain: "Solar Energy",
    role: "Cloud & DevOps Support Engineer",
    description:
      "DevOps support for a solar energy management platform built with ReactJS. Implemented security configurations, managed CI/CD pipelines, and provided ongoing infrastructure monitoring and maintenance.",
    responsibilities: [
      "Cloud infrastructure and DevOps operations",
      "Security configurations and access control implementation",
      "CI/CD pipeline support and deployment management",
      "Infrastructure monitoring and performance optimization",
    ],
    tech: [
      "ReactJS",
      "MS SQL Server",
      "AWS",
      "Jenkins",
      "Prometheus",
      "Grafana",
    ],
    impact: [
      "Enhanced security posture",
      "Improved deployment reliability",
      "Better resource utilization",
    ],
  },
  {
    icon: BookOpen,
    title: "Nextestify",
    domain: "Online Examination Platform",
    role: "Cloud & DevOps Support Engineer",
    description:
      "Complete DevOps and DevSecOps support for an online examination platform. Integrated security best practices throughout the CI/CD pipeline, implemented infrastructure automation, and managed deployments during high-traffic exam periods.",
    responsibilities: [
      "Cloud infrastructure and DevOps operations",
      "DevSecOps integration into CI/CD pipelines",
      "Security best practices and configurations implementation",
      "Deployment, monitoring, and ongoing support",
    ],
    tech: [
      "ReactJS",
      "MongoDB",
      "AWS",
      "SonarQube",
      "OWASP ZAP",
      "GitLeaks",
      "Grafana",
      "Prometheus",
    ],
    impact: [
      "Zero security breaches",
      "Improved deployment frequency",
      "Enhanced code quality through automated security scanning",
    ],
  },
];

const ProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const openProject = (index: number) => {
    setSelectedProject(index);
    document.body.style.overflow = "hidden";
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => openProject(i)}
              className={`group relative p-5 rounded-xl cursor-pointer transition-all duration-300 ${
                project.highlight
                  ? "bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/40 hover:border-primary shadow-lg hover:shadow-primary/20"
                  : "bg-gradient-card border border-border hover:border-primary/30 hover:shadow-lg"
              }`}
            >
              {/* Featured Badge */}
              {project.highlight && (
                <div className="absolute -top-2.5 right-4">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-primary text-primary-foreground shadow-md">
                    Featured
                  </span>
                </div>
              )}

              {/* Icon and Title */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                    project.highlight ? "bg-primary/20" : "bg-primary/10"
                  } group-hover:scale-110 transition-transform`}
                >
                  <project.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {project.domain}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description Preview */}
              <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                {project.description}
              </p>

              {/* Tech Preview */}
              <div className="flex flex-wrap gap-1 mb-3">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground border border-border/30"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 4 && (
                  <span className="text-[10px] font-mono px-2 py-0.5 text-muted-foreground">
                    +{project.tech.length - 4}
                  </span>
                )}
              </div>

              {/* Click indicator */}
              <div
                className={`flex items-center justify-end gap-1 text-primary text-xs transition-all ${hoveredProject === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
              >
                <span>Click to expand</span>
                <ChevronRight className="h-3 w-3" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Screen Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={closeProject}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-background border border-border shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects[selectedProject];
                  return (
                    <div className="p-6 md:p-8">
                      {/* Close Button */}
                      <button
                        onClick={closeProject}
                        className="absolute top-4 right-4 p-2 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      {/* Highlight Badge */}
                      {project.highlight && (
                        <div className="mb-4">
                          <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                            Featured Project
                          </span>
                        </div>
                      )}

                      {/* Header */}
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                            project.highlight
                              ? "bg-primary/20"
                              : "bg-primary/10"
                          }`}
                        >
                          <project.icon className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                            {project.title}
                          </h2>
                          <div className="flex flex-wrap items-center gap-3 mt-2">
                            <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full">
                              {project.domain}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {project.role}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Responsibilities & Impact */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="text-sm font-mono text-primary mb-3 uppercase tracking-wider flex items-center gap-2">
                            <Shield className="h-3.5 w-3.5" />
                            What I Did
                          </h4>
                          <ul className="space-y-2">
                            {project.responsibilities.map((r) => (
                              <li
                                key={r}
                                className="text-sm text-muted-foreground flex items-start gap-3"
                              >
                                <span className="text-accent mt-1.5">▹</span>
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-mono text-primary mb-3 uppercase tracking-wider flex items-center gap-2">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Results & Impact
                          </h4>
                          <ul className="space-y-2">
                            {project.impact.map((imp) => (
                              <li
                                key={imp}
                                className="text-sm text-muted-foreground flex items-start gap-3"
                              >
                                <span className="text-primary mt-1.5">✓</span>
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="border-t border-border pt-5">
                        <h4 className="text-sm font-mono text-muted-foreground mb-3 uppercase tracking-wider">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="text-sm font-mono px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border/50"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
            <RefreshCw className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              More projects available upon request
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectsPage;
