// File: src/pages/ExperiencePage.tsx

import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  CheckCircle,
  Cloud,
  Shield,
  Terminal,
  Monitor,
  TrendingUp,
  ChevronRight,
  X,
  Lock,
  Eye,
} from "lucide-react";
import { useState } from "react";

// Custom Icons
const ServerIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const CpuIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="14" x2="4" y2="14" />
  </svg>
);

// All Experiences Data with Complete Content
const allExperiences = [
  {
    title: "Cloud Manager",
    subtitle: "DevOps & Security Focus",
    company: "Sankara Software Services Pvt Ltd",
    period: "Jul 2023 — Present",
    icon: Cloud,
    iconColor: "text-primary",
    borderColor: "border-primary/40",
    bgGradient: "from-primary/10 via-primary/5 to-transparent",
    featured: true,
    sections: [
      {
        title: "☁️ Cloud Infrastructure & AWS Management",
        icon: Cloud,
        items: [
          "Architect, deploy, and manage secure, scalable, and highly available AWS infrastructure",
          "Implement IAM security best practices, including root account protection, role-based access control (RBAC), and least-privilege policies",
          "Provision and optimize EC2 instances for performance, cost, and reliability (deployment, patching, scaling)",
          "Design and manage VPC architecture (subnets, route tables, internet gateways, network segmentation)",
          "Administer Amazon S3 storage with lifecycle policies, access control, and data protection strategies",
          "Configure CloudWatch monitoring, logging, and alerting for proactive issue detection and operational visibility",
          "Perform continuous vulnerability assessments using AWS Inspector, improving cloud security posture",
          "Ensure high availability, minimal downtime, and cost optimization across production environments",
        ],
      },
      {
        title: "🚀 DevOps Implementation",
        icon: Terminal,
        items: [
          "Built and maintained end-to-end CI/CD pipelines using Jenkins integrated with Git",
          "Containerized applications using Docker and managed orchestration with Kubernetes",
          "Implemented Infrastructure as Code (IaC) using Terraform for automated and consistent infrastructure provisioning",
          "Designed and executed Blue-Green deployment strategies, achieving zero/minimal downtime releases",
          "Provided L1 release and production support, ensuring stable and smooth deployments",
        ],
      },
      {
        title: "🔐 DevSecOps Integration",
        icon: Shield,
        items: [
          "Integrated security into CI/CD pipelines using SonarQube (code quality & SAST)",
          "OWASP Dependency-Check (open-source vulnerability scanning)",
          "OWASP ZAP (DAST testing)",
          "Enforced pre-deployment security validation, significantly reducing vulnerabilities in production environments",
        ],
      },
      {
        title: "📊 Monitoring, Logging & Observability",
        icon: Monitor,
        items: [
          "Implemented centralized monitoring using Prometheus (metrics collection), Grafana (dashboards & alerting), and Loki (log management)",
          "Built custom dashboards for Linux, Windows, MS SQL, and MongoDB environments",
          "Configured real-time alerting systems, improving incident response and system uptime",
        ],
      },
      {
        title: "🛡️ Cybersecurity & Compliance",
        icon: Lock,
        items: [
          "Developed and maintained Security Policies, Business Continuity Plan (BCP), Disaster Recovery Plan (DRP), Risk Management Framework, and Incident Response Procedures",
          "Conducted application and network vulnerability assessments using Rapid7, Nessus, and Nmap",
          "Strengthened overall security posture and compliance readiness",
        ],
      },
    ],
    tech: [
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "SonarQube",
      "OWASP ZAP",
      "Prometheus",
      "Grafana",
      "Loki",
      "Rapid7",
      "Nessus",
    ],
    previewTech: ["AWS", "Terraform", "Docker", "K8s", "Jenkins"],
  },
  {
    title: "System Administrator",
    company: "Sankara Software Services Pvt Ltd",
    period: "Jun 2022 — Jul 2023",
    duration: "1 yr 2 mos",
    icon: ServerIcon,
    iconColor: "text-blue-400",
    borderColor: "border-border",
    bgGradient: "from-muted/30 to-transparent",
    achievements: [
      "Managed Active Directory (AD) operations including user creation, modification, and deactivation, ensuring secure access control",
      "Handled complete IT asset management lifecycle, including tracking, allocation, and maintenance of systems",
      "Administered and monitored server room operations, ensuring uptime, cooling, and physical security",
      "Managed UPS systems, including health monitoring, maintenance coordination, and power backup reliability",
      "Maintained and monitored CCTV surveillance systems for office and server room security",
      "Managed biometric access systems for employee attendance and secure entry control",
      "Provided network administration (L1/L2 support) including troubleshooting, basic configuration of switches/routers, and connectivity management",
      "Handled storage management, including data availability, backup coordination, and capacity monitoring",
      "Delivered end-user and developer support, ensuring all required tools, access, and environments were properly configured for productivity",
      "Provided remote technical support and quick issue resolution to minimize downtime",
    ],
    tech: [
      "Active Directory",
      "Windows Server",
      "Networking",
      "CCTV",
      "Biometric Systems",
      "Asset Management",
      "UPS",
      "Remote Support",
    ],
    previewTech: ["Active Directory", "Windows Server", "Networking", "CCTV"],
  },
  {
    title: "Desktop Support Engineer",
    company: "Aforeserve Pvt Ltd",
    period: "Dec 2018 — Dec 2021",
    duration: "3 yrs 1 mo",
    client: "Jio (Tamil Nadu – Thousand Lights & multiple locations)",
    icon: Monitor,
    iconColor: "text-green-400",
    borderColor: "border-border",
    bgGradient: "from-muted/30 to-transparent",
    achievements: [
      "Provided L1 IT support for 5000+ assets across 3 headquarters, 7 warehouses, and multiple Jio centers throughout Tamil Nadu",
      "Delivered end-user support for laptops, desktops, and printers, including warranty handling and vendor coordination (HP 3rd-party support)",
      "Managed incidents and service requests using HP Service Manager (HPSM) ticketing tool, ensuring SLA compliance",
      "Administered Active Directory (AD) for user account management, access control, and issue resolution",
      "Handled endpoint data backup operations, ensuring all employee systems were regularly backed up; proactively followed up via email for missed backups",
      "Performed basic network support (L1) including router, switch installation, and configuration, along with troubleshooting connectivity issues",
      "Supported CCTV surveillance systems, ensuring continuous monitoring and quick issue resolution",
      "Coordinated remote support and on-site vendor visits to resolve hardware/software issues efficiently",
      "Maintained accurate asset inventory and stock management, ensuring proper tracking and availability of IT equipment",
      "Provided multi-location support through remote tools, phone, and on-site visits, improving user productivity and minimizing downtime",
    ],
    tech: [
      "HP Service Manager (HPSM)",
      "Active Directory",
      "Networking",
      "CCTV",
      "Asset Management",
      "Remote Support",
      "Vendor Coordination",
    ],
    previewTech: ["HPSM", "Active Directory", "Networking", "CCTV"],
  },
  {
    title: "Technical Support Engineer",
    company: "Origin ITFS Pvt Ltd",
    period: "Apr 2016 — Jul 2018",
    duration: "2 yrs 4 mos",
    client: "Income Tax Department, Nungambakkam",
    icon: CpuIcon,
    iconColor: "text-purple-400",
    borderColor: "border-border",
    bgGradient: "from-muted/30 to-transparent",
    achievements: [
      "Provided end-to-end AMC (Annual Maintenance Contract) support for IT infrastructure, including laptops, desktops, and printers (hardware & software troubleshooting)",
      "Managed and supported 3000+ IT assets, ensuring smooth daily operations and minimal downtime",
      "Handled an average of 20+ service tickets per day using the IBM ticketing system, ensuring timely resolution within SLA",
      "Delivered remote and telephonic technical support, improving response time and user satisfaction",
      "Performed basic network troubleshooting and connectivity issue resolution",
      "Maintained accurate asset inventory and service records using Excel, ensuring proper tracking and compliance",
      "Coordinated with users and internal teams to ensure efficient issue resolution and preventive maintenance",
      "Contributed to system reliability and operational efficiency through proactive monitoring and maintenance activities",
    ],
    tech: [
      "IBM Ticketing System",
      "Hardware Troubleshooting",
      "Network Support",
      "Asset Management",
      "Remote Support",
      "Excel",
    ],
    previewTech: ["IBM Ticketing", "Hardware", "Network", "Excel"],
  },
];

const careerProgression = [
  { year: "2016", role: "Tech Support", company: "Origin" },
  { year: "2018", role: "Desktop Support", company: "Aforeserve" },
  { year: "2022", role: "System Admin", company: "Sankara" },
  { year: "2023", role: "Cloud Manager", company: "Sankara", highlight: true },
];

const ExperiencePage = () => {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(
    null,
  );

  const openExperience = (index: number) => {
    setSelectedExperience(index);
    document.body.style.overflow = "hidden";
  };

  const closeExperience = () => {
    setSelectedExperience(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Career Progression Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20"
        >
          <div className="flex items-center justify-center gap-2 md:gap-4">
            <TrendingUp className="h-4 w-4 text-primary hidden sm:block" />
            {careerProgression.map((step, i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`text-center ${step.highlight ? "bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/30" : ""}`}
                >
                  <p className="text-xs text-muted-foreground">{step.year}</p>
                  <p
                    className={`text-xs font-medium ${step.highlight ? "text-primary" : "text-foreground"}`}
                  >
                    {step.role}
                  </p>
                  <p className="text-[10px] text-muted-foreground hidden sm:block">
                    {step.company}
                  </p>
                </div>
                {i < careerProgression.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience Cards Grid - 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allExperiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openExperience(index)}
              className={`group p-5 rounded-xl bg-gradient-to-br ${exp.bgGradient} border-2 ${exp.borderColor} cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] ${
                exp.featured ? "md:col-span-2" : ""
              }`}
            >
              {/* Header Row */}
              <div className="flex items-start gap-3">
                <div
                  className={`p-2.5 rounded-xl ${exp.featured ? "bg-primary/20" : "bg-muted/30"} group-hover:scale-110 transition-transform`}
                >
                  <exp.icon className={`h-6 w-6 ${exp.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-foreground">
                      {exp.title}
                    </h3>
                    {exp.subtitle && (
                      <span className="text-sm text-primary font-medium hidden sm:inline">
                        ({exp.subtitle})
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground mt-0.5">
                    <Building2 className="h-3.5 w-3.5" />
                    <span className="text-sm">{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </span>
                    {exp.duration && (
                      <span className="bg-muted/30 px-2 py-0.5 rounded-full text-[10px]">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                </div>
                {exp.featured && (
                  <span className="text-[10px] bg-primary/20 text-primary px-2 py-1 rounded-full border border-primary/30">
                    Current
                  </span>
                )}
              </div>

              {/* Client Info */}
              {exp.client && (
                <div className="mt-2 text-xs text-muted-foreground italic bg-muted/20 px-3 py-1 rounded-lg">
                  📋 {exp.client}
                </div>
              )}

              {/* Tech Preview */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {exp.previewTech.map((tech) => (
                  <span
                    key={tech}
                    className={`text-xs px-2.5 py-1 rounded-full ${
                      exp.featured
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-muted/30 text-muted-foreground border border-border/30"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
                {exp.tech.length > exp.previewTech.length && (
                  <span className="text-xs px-2 py-1 text-muted-foreground">
                    +{exp.tech.length - exp.previewTech.length}
                  </span>
                )}
              </div>

              {/* Quick Preview */}
              {!exp.featured && exp.achievements && (
                <div className="mt-3 text-xs text-muted-foreground line-clamp-2">
                  {exp.achievements.slice(0, 2).join(" • ")}
                </div>
              )}

              {/* Click indicator */}
              <div className="flex justify-end mt-3">
                <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Click to expand <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Screen Modal */}
        <AnimatePresence>
          {selectedExperience !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={closeExperience}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-background border border-border shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const exp = allExperiences[selectedExperience];
                  const isFeatured = exp.featured;

                  return (
                    <div className="p-6">
                      <button
                        onClick={closeExperience}
                        className="absolute top-4 right-4 p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors z-10"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      <div className="flex items-start gap-4 mb-6 pr-8">
                        <div
                          className={`p-3 rounded-xl ${isFeatured ? "bg-primary/20" : "bg-muted/30"}`}
                        >
                          <exp.icon className={`h-7 w-7 ${exp.iconColor}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-2xl font-bold text-foreground">
                              {exp.title}
                            </h3>
                            {exp.subtitle && (
                              <span className="text-primary text-lg">
                                ({exp.subtitle})
                              </span>
                            )}
                          </div>
                          <p className="text-muted-foreground text-lg">
                            {exp.company}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {exp.period} {exp.duration && `· ${exp.duration}`}
                          </p>
                          {exp.client && (
                            <p className="text-sm text-muted-foreground mt-2 bg-muted/20 px-4 py-1.5 rounded-lg inline-block">
                              📋 Client: {exp.client}
                            </p>
                          )}
                        </div>
                      </div>

                      {isFeatured && exp.sections ? (
                        <div className="space-y-4 mb-6">
                          {exp.sections.map((section, sIdx) => (
                            <div
                              key={sIdx}
                              className="border border-border/50 rounded-xl overflow-hidden"
                            >
                              <div className="w-full p-4 bg-muted/20 border-b border-border/30">
                                <span className="font-semibold text-foreground">
                                  {section.title}
                                </span>
                              </div>
                              <div className="p-4 space-y-2">
                                {section.items.map((item, i) => (
                                  <p
                                    key={i}
                                    className="text-sm text-muted-foreground flex items-start gap-3"
                                  >
                                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </p>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mb-6">
                          <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">
                            📋 Key Responsibilities
                          </h4>
                          <div className="space-y-2">
                            {exp.achievements?.map((achievement, i) => (
                              <div
                                key={i}
                                className="text-sm text-muted-foreground flex items-start gap-3"
                              >
                                <CheckCircle className="h-4 w-4 text-primary/60 flex-shrink-0 mt-0.5" />
                                <span>{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="border-t border-border pt-5">
                        <h4 className="text-sm font-mono text-muted-foreground mb-4 uppercase tracking-wider">
                          🛠️ Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map((tech) => (
                            <span
                              key={tech}
                              className={`text-sm px-4 py-2 rounded-full border ${
                                isFeatured
                                  ? "bg-primary/10 text-primary border-primary/20"
                                  : "bg-muted/30 text-muted-foreground border-border/30"
                              }`}
                            >
                              {tech}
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
      </div>
    </div>
  );
};

export default ExperiencePage;
