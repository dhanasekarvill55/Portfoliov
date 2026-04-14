// File: src/pages/SkillsPage.tsx

import { motion, AnimatePresence } from "framer-motion";
import {
  Cloud,
  Cog,
  Container,
  Shield,
  Eye,
  Bug,
  Server,
  Wrench,
  Award,
  X,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const skillCategories = [
  {
    title: "Cloud Platforms",
    icon: Cloud,
    level: "Expert",
    description: "Building and managing cloud infrastructure",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS IAM",
      "AWS VPC",
      "CloudFront",
      "AWS WAF",
      "AWS Inspector",
      "AWS Backup",
      "Microsoft Azure",
    ],
    color: "text-primary",
    bgColor: "bg-primary/5",
    borderColor: "border-primary/20",
    detailedDescription: "Extensive experience architecting and managing cloud infrastructure on AWS and Azure. Proficient in core services including compute, storage, networking, and security.",
  },
  {
    title: "DevOps & Automation",
    icon: Cog,
    level: "Expert",
    description: "Automating deployments and workflows",
    items: [
      "Jenkins",
      "Git & GitHub",
      "Terraform",
      "CloudFormation",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],
    color: "text-primary",
    bgColor: "bg-primary/5",
    borderColor: "border-primary/20",
    detailedDescription: "End-to-end CI/CD pipeline implementation with Jenkins, Git, and container orchestration. Infrastructure as Code using Terraform and CloudFormation.",
  },
  {
    title: "Kubernetes & Containers",
    icon: Container,
    level: "Advanced",
    description: "Running applications in containers",
    items: [
      "CKA Certified",
      "CKS Certified",
      "Container Security",
      "Helm Charts",
      "Docker Compose",
      "Pod Management",
    ],
    color: "text-secondary",
    bgColor: "bg-secondary/5",
    borderColor: "border-secondary/20",
    detailedDescription: "Certified Kubernetes Administrator (CKA) and Security Specialist (CKS). Experience with container orchestration, Helm charts, and container security best practices.",
  },
  {
    title: "Security & Compliance",
    icon: Shield,
    level: "Advanced",
    description: "Keeping systems and data safe",
    items: [
      "DevSecOps",
      "SAST/DAST Testing",
      "Vulnerability Management",
      "Penetration Testing",
      "SIEM Tools",
      "Incident Response",
    ],
    color: "text-accent",
    bgColor: "bg-accent/5",
    borderColor: "border-accent/20",
    detailedDescription: "Comprehensive security implementation including DevSecOps practices, vulnerability assessments, penetration testing, and incident response procedures.",
  },
  {
    title: "Monitoring & Observability",
    icon: Eye,
    level: "Advanced",
    description: "Watching systems to catch problems early",
    items: [
      "Prometheus",
      "Grafana",
      "Loki",
      "Datadog",
      "AWS CloudWatch",
      "Application Performance Monitoring",
    ],
    color: "text-secondary",
    bgColor: "bg-secondary/5",
    borderColor: "border-secondary/20",
    detailedDescription: "Full-stack monitoring using Prometheus, Grafana, and Loki. Custom dashboard creation and real-time alerting for proactive issue detection.",
  },
  {
    title: "Security Testing Tools",
    icon: Bug,
    level: "Advanced",
    description: "Finding and fixing security issues",
    items: [
      "SonarQube",
      "OWASP ZAP",
      "Nmap",
      "Burp Suite",
      "Qualys",
      "Rapid7",
      "GitLeaks",
    ],
    color: "text-accent",
    bgColor: "bg-accent/5",
    borderColor: "border-accent/20",
    detailedDescription: "Proficient with industry-standard security testing tools for SAST, DAST, vulnerability scanning, and penetration testing.",
  },
  {
    title: "IT Infrastructure",
    icon: Server,
    level: "Advanced",
    description: "Managing servers and networks",
    items: [
      "Windows Server",
      "Ubuntu Linux",
      "Red Hat Linux",
      "NAS Storage",
      "Firewall Configuration",
      "Network Switches",
      "Patch Management",
    ],
    color: "text-secondary",
    bgColor: "bg-secondary/5",
    borderColor: "border-secondary/20",
    detailedDescription: "Strong foundation in IT infrastructure including Windows/Linux server administration, networking, storage, and security configurations.",
  },
  {
    title: "IT Operations",
    icon: Wrench,
    level: "Proficient",
    description: "Keeping IT systems running smoothly",
    items: [
      "Asset Management",
      "Vendor Coordination",
      "Cost Optimization",
      "Disaster Recovery",
      "Business Continuity Planning",
    ],
    color: "text-muted-foreground",
    bgColor: "bg-muted/30",
    borderColor: "border-border",
    detailedDescription: "Operational excellence in IT asset management, vendor relationships, cost optimization strategies, and business continuity planning.",
  },
];

const SkillsPage = () => {
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);

  const openSkill = (index: number) => {
    setSelectedSkill(index);
    document.body.style.overflow = "hidden";
  };

  const closeSkill = () => {
    setSelectedSkill(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Skills Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => openSkill(i)}
              className={`group p-5 rounded-xl border-2 ${cat.borderColor} ${cat.bgColor} cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]`}
            >
              {/* Header with icon */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${cat.bgColor} border ${cat.borderColor} group-hover:scale-110 transition-transform`}
                >
                  <cat.icon className={`h-5 w-5 ${cat.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-foreground text-sm truncate">
                      {cat.title}
                    </h3>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${cat.borderColor} ${cat.color} flex-shrink-0`}
                    >
                      {cat.level}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Skill items preview */}
              <div className="flex flex-wrap gap-1.5">
                {cat.items.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-full bg-background/50 text-muted-foreground border border-border/50"
                  >
                    {item}
                  </span>
                ))}
                {cat.items.length > 4 && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-muted/30 text-muted-foreground">
                    +{cat.items.length - 4} more
                  </span>
                )}
              </div>

              {/* Click indicator */}
              <div className="flex justify-end mt-3">
                <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Click to expand <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Always Learning Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-5 rounded-xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Always Learning
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Technology changes fast, so I make time to learn new tools and
                improve my skills. I currently hold 10+ certifications and
                regularly take online courses to stay current with cloud,
                security, and DevOps best practices.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Full Screen Modal */}
        <AnimatePresence>
          {selectedSkill !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={closeSkill}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-background border border-border shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const skill = skillCategories[selectedSkill];
                  return (
                    <div className="p-6">
                      <button
                        onClick={closeSkill}
                        className="absolute top-4 right-4 p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      {/* Header */}
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`p-3 rounded-xl ${skill.bgColor} border-2 ${skill.borderColor}`}
                        >
                          <skill.icon className={`h-8 w-8 ${skill.color}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-2xl font-bold text-foreground">
                              {skill.title}
                            </h3>
                            <span
                              className={`text-xs font-mono px-3 py-1 rounded-full border ${skill.borderColor} ${skill.color}`}
                            >
                              {skill.level}
                            </span>
                          </div>
                          <p className="text-muted-foreground mt-1">
                            {skill.description}
                          </p>
                        </div>
                      </div>

                      {/* Detailed Description */}
                      <div className="mb-6 p-4 rounded-xl bg-muted/20 border border-border/30">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {skill.detailedDescription}
                        </p>
                      </div>

                      {/* All Skills Grid */}
                      <div>
                        <h4 className="text-xs font-mono text-primary uppercase tracking-wider mb-4">
                          Skills & Technologies
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {skill.items.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 p-2 rounded-lg bg-muted/20 border border-border/30"
                            >
                              <div className={`w-1.5 h-1.5 rounded-full ${skill.color} bg-current`} />
                              <span className="text-sm text-foreground">{item}</span>
                            </div>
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
      </div>
    </div>
  );
};

export default SkillsPage;