// File: src/pages/CertificationsPage.tsx

import { motion } from "framer-motion";
import {
  Award,
  Cloud,
  Shield,
  Container,
  Terminal,
  Lock,
  Server,
} from "lucide-react";

const certifications = [
  {
    name: "AWS Solutions Architect",
    org: "Amazon Web Services",
    category: "Cloud",
    color: "text-primary",
    icon: Cloud,
    description: "Design and deploy scalable systems on AWS",
  },
  {
    name: "Azure DevOps Engineer Expert",
    org: "Microsoft",
    category: "Cloud",
    color: "text-secondary",
    icon: Cloud,
    description: "Build and release pipelines on Azure",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    org: "CNCF",
    category: "Container",
    color: "text-secondary",
    icon: Container,
    description: "Manage and operate Kubernetes clusters",
  },
  {
    name: "Certified Kubernetes Security Specialist (CKS)",
    org: "CNCF",
    category: "Security",
    color: "text-accent",
    icon: Shield,
    description: "Secure container-based applications",
  },
  {
    name: "HashiCorp Certified: Terraform Associate",
    org: "HashiCorp",
    category: "Infrastructure as Code",
    color: "text-secondary",
    icon: Terminal,
    description: "Automate cloud infrastructure with code",
  },
  {
    name: "HashiCorp Certified: Vault Associate",
    org: "HashiCorp",
    category: "Security",
    color: "text-accent",
    icon: Lock,
    description: "Manage secrets and protect sensitive data",
  },
  {
    name: "Prometheus Certified Associate (PCA)",
    org: "CNCF",
    category: "Monitoring",
    color: "text-secondary",
    icon: Terminal,
    description: "Monitor systems and create alerts",
  },
  {
    name: "Red Hat Certified System Administrator (RHCSA)",
    org: "Red Hat",
    category: "Linux",
    color: "text-destructive",
    icon: Server,
    description: "Manage and troubleshoot Linux servers",
  },
  {
    name: "CompTIA Security+",
    org: "CompTIA",
    category: "Security",
    color: "text-accent",
    icon: Shield,
    description: "Understand core security concepts",
  },
  {
    name: "Ethical Hacking Essentials",
    org: "EC-Council",
    category: "Security",
    color: "text-accent",
    icon: Shield,
    description: "Find and fix security weaknesses",
  },
];

const CertificationsPage = () => (
  <div className="py-16 md:py-20">
    <div className="container mx-auto px-4 max-w-5xl">
      {/* Top note - Always learning */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
          <Award className="h-4 w-4 text-primary" />
          <span className="text-sm text-foreground font-medium">
            Always learning and preparing for the next certification
          </span>
        </div>
      </motion.div>

      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group flex items-start gap-4 p-5 rounded-lg bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <cert.icon className={`h-5 w-5 ${cert.color}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cert.name}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted text-muted-foreground whitespace-nowrap">
                  {cert.category}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{cert.org}</p>
              <p className="text-xs text-muted-foreground/70 mt-2 leading-relaxed">
                {cert.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom note - Total count */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-10 text-center"
      >
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-muted/30 border border-border">
          <Award className="h-5 w-5 text-primary" />
          <span className="text-sm text-muted-foreground">
            <span className="text-foreground font-bold text-lg">10+</span>{" "}
            Professional Certifications
          </span>
        </div>
      </motion.div>
    </div>
  </div>
);

export default CertificationsPage;
