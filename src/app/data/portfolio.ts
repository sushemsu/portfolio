export type BadgeTone =
  | "teal"
  | "purple"
  | "orange"
  | "blue"
  | "yellow"
  | "red"
  | "cyan"
  | "green";

export interface ToolBadge {
  name: string;
  tone: BadgeTone;
}

export type CapabilityIconKey =
  | "terraform"
  | "orchestration"
  | "team"
  | "observability"
  | "cicd"
  | "security"
  | "architecture";

export interface CapabilityItem {
  id: string;
  title: string;
  icon: CapabilityIconKey;
  summary: string;
  bullets?: string[];
  tools?: ToolBadge[];
  spanFull?: boolean;
}

export interface WorkflowStep {
  step: number;
  phase: string;
  title: string;
}

export interface ExperienceItem {
  company: string;
  title: string;
  dates: string;
  location: string;
  isRemote?: boolean;
  highlights: string[];
  tags?: string[];
}

export const PROFILE = {
  name: "Nicholas Strange",
  role: "Senior DevOps Engineer",
  tagline: "Platform Engineering · Cloud Infrastructure · DevSecOps",
  location: "Colorado · Remote",
  email: "sushemsu@gmail.com",
  mailto:
    "mailto:sushemsu@gmail.com?subject=DevOps%20Engineer%20from%20Portfolio&body=Hello%20Nicholas%2C%0A%0AI%20am%20reaching%20out%20about%20...",
  linkedin: "https://www.linkedin.com/in/nick-strange-74162077/",
  about:
    "As a Senior DevOps Engineer, I specialize in building scalable, reliable, and secure systems that empower teams to deliver software with confidence. My approach focuses on automation, observability, and resilient architecture—ensuring that infrastructure and pipelines evolve in step with product growth and organizational needs.",
  stats: [
    { label: "Years in Engineering", value: "15+" },
    { label: "Primary Focus", value: "Platform & SRE" },
    { label: "Core Stack", value: "AWS · K8s · IaC" },
  ],
} as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "iac",
    title: "Infrastructure as Code",
    icon: "terraform",
    summary:
      "I have hands-on experience with Infrastructure as Code (IaC) tools, including Terraform and AWS CloudFormation. My approach emphasizes modularity, scalability, resilience, and idempotency—ensuring that environments are predictable, repeatable, and easy to manage. I follow best practices such as separating environments, using reusable modules, and integrating IaC with CI/CD pipelines for automated provisioning and updates.",
    tools: [
      { name: "Terraform", tone: "purple" },
      { name: "AWS CloudFormation", tone: "orange" },
    ],
  },
  {
    id: "orchestration",
    title: "Orchestration",
    icon: "orchestration",
    summary:
      "Automation alone is not sufficient—I aim to orchestrate the entire software development lifecycle to minimize manual intervention and cognitive overhead. By embedding observability into the development process, I ensure teams have real-time insights into system health, performance, and reliability. I advocate for proactive monitoring, structured logging, and traceability across services so developers can focus on building features rather than firefighting.",
  },
  {
    id: "team-integration",
    title: "Team Integration",
    icon: "team",
    summary:
      "DevOps should never exist in a silo or remain just a theoretical concept. I actively foster strong collaboration across development, security, and operations teams to ensure shared ownership of both the build and runtime environments. By being involved early in design and planning stages, I help guide decisions that prioritize scalability, security, and maintainability from the start.",
    tools: [
      { name: "Jira", tone: "blue" },
      { name: "Trello", tone: "yellow" },
      { name: "ServiceNow", tone: "red" },
      { name: "Teams", tone: "teal" },
      { name: "Slack", tone: "purple" },
      { name: "Zoom", tone: "cyan" },
    ],
  },
  {
    id: "observability",
    title: "Observability",
    icon: "observability",
    summary:
      "I design and implement comprehensive observability frameworks that turn infrastructure and application behavior into actionable insight:",
    bullets: [
      "Develop alerting and SLO-based monitoring strategies to proactively detect performance regressions and reliability risks.",
      "Advocate for a data-driven operations culture, where teams use telemetry to improve system performance, resilience, and customer experience.",
      "Integrate observability into CI/CD workflows to enable early detection and faster remediation.",
    ],
    tools: [
      { name: "Datadog", tone: "purple" },
      { name: "Prometheus", tone: "orange" },
      { name: "Grafana", tone: "yellow" },
      { name: "Elastic", tone: "blue" },
    ],
  },
  {
    id: "cicd",
    title: "CI/CD",
    icon: "cicd",
    summary:
      "I architect and maintain end-to-end CI/CD pipelines that enable teams to ship code securely and efficiently:",
    bullets: [
      "Enforce quality gates through automated testing, static analysis, and vulnerability scanning.",
      "Implement progressive delivery strategies (blue/green, canary, feature flags) for safe, zero-downtime releases.",
      "Focus on pipeline reliability and feedback loops, ensuring developers receive fast, consistent feedback on every change.",
    ],
    tools: [
      { name: "Argo Suite", tone: "orange" },
      { name: "GitLab CI", tone: "cyan" },
      { name: "Jenkins", tone: "blue" },
      { name: "GitHub Actions", tone: "red" },
      { name: "Concourse CI", tone: "green" },
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: "security",
    summary:
      "I embed security into every phase of development and operations—shifting left while maintaining a practical DevSecOps approach:",
    bullets: [
      "Automate vulnerability scanning (containers, IaC, dependencies) and integrate findings into CI/CD.",
      "Manage secrets and identity securely using AWS IAM, HashiCorp Vault, and SSO integrations.",
      "Apply least privilege principles, network segmentation, and encryption by default.",
      "Collaborate with security teams to perform threat modeling, compliance checks, and incident response drills.",
    ],
    tools: [
      { name: "SecScan", tone: "purple" },
      { name: "CrowdStrike Falcon", tone: "yellow" },
      { name: "AWS Inspector", tone: "orange" },
      { name: "Sonar", tone: "blue" },
      { name: "Renovate", tone: "green" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture",
    icon: "architecture",
    spanFull: true,
    summary:
      "I design and implement cloud-native infrastructure that balances scalability, cost, and maintainability:",
    bullets: [
      "Architect highly available systems using AWS, Kubernetes, and Terraform.",
      "Develop infrastructure as code (IaC) that is modular, version-controlled, and reviewable.",
      "Utilize microservice and event-driven architectures to support complex, distributed systems.",
      "Focus on resilience, scalability, and cost optimization, aligning infrastructure decisions with business objectives.",
      "Enable self-service and platform engineering to empower development teams while maintaining governance and standards.",
    ],
    tools: [
      { name: "Miro", tone: "purple" },
      { name: "Lucid", tone: "blue" },
      { name: "Mind Map", tone: "teal" },
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    phase: "Discovery",
    title: "Hear of a new product or software",
  },
  {
    step: 2,
    phase: "Research",
    title: "View website, examples, and evaluate alternatives",
  },
  {
    step: 3,
    phase: "Triage",
    title: "Review if the product will be an upgrade or provide clear value",
  },
  {
    step: 4,
    phase: "Alignment",
    title:
      "Discuss with the team to weigh benefits, drawbacks, costs, and existing solutions",
  },
  {
    step: 5,
    phase: "Proposal",
    title: "Submit the idea and form a focused spike",
  },
  {
    step: 6,
    phase: "Prototype",
    title: "Build a POC on local machine or lower sandbox environment",
  },
  {
    step: 7,
    phase: "Validation",
    title: "Test the POC and have team members validate the deployment",
  },
  {
    step: 8,
    phase: "Decision",
    title: "Determine with team(s) whether the project should move forward",
  },
  {
    step: 9,
    phase: "Architecture",
    title: "Design a rollout plan, architecture layout, and cost estimate",
  },
  {
    step: 10,
    phase: "Execution",
    title:
      "Designate tasks for documentation, rollout, and write up a backout plan",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Morning Consult",
    title: "Senior DevOps Engineer II — Platform",
    dates: "Jul 2022 – Oct 2025",
    location: "Remote",
    isRemote: true,
    highlights: [
      "On the DevOps Platform team: automate and orchestrate pipelines for existing and new infrastructure.",
      "Plan, design, and document software project initiatives.",
      "Mentor and pair with peers to help both parties professionally develop.",
      "Collaborate with external teams and stakeholders to build strong rapport and meet SLAs/SLOs.",
      "Design, discuss, codify, document, and deploy project initiatives from start to finish.",
    ],
    tags: ["Platform Engineering", "CI/CD", "IaC", "SLAs/SLOs", "Mentorship"],
  },
  {
    company: "VMware",
    title: "Site Reliability Engineer",
    dates: "Apr 2021 – Jul 2022",
    location: "Remote",
    isRemote: true,
    highlights: [
      "Create, implement, and maintain automation infrastructure utilizing Concourse CI paired with GitLab.",
      "Debug and troubleshoot systems and pipelines for infrastructure deployed in AWS (EC2, EKS, ECS).",
      "Write and maintain configuration as code with Ansible.",
      "Foster rapport between dev and ops groups to provide cohesion and a synergetic workflow benefiting both teams.",
      "Create and update documentation related to tasks and duties.",
      "Collaborate to improve current implementations and integrate newer solutions across environments.",
    ],
    tags: ["AWS", "EKS / ECS", "Concourse CI", "GitLab", "Ansible"],
  },
  {
    company: "Comcast",
    title: "DevOps Engineer / Developer",
    dates: "Jan 2020 – Apr 2021",
    location: "Denver, CO",
    highlights: [
      "Implement technical infrastructure solutions to support the deployment of IP video technologies and services.",
      "Oversee configuration and capacity management of infrastructure domains for production environments.",
      "Monitor and maintain fault-tolerant and distributed virtual machines (para and full).",
      "Develop tools and processes for monitoring and managing physical and container-based systems.",
      "Collaborate, support, and implement forward-looking designs provided by Platform Infrastructure Engineering.",
      "Support Platform CI/CD development initiatives to augment platform automation and remove manual operations.",
      "Foster cross-functional knowledge sharing and mentoring among engineering teams.",
    ],
    tags: ["Containers", "CI/CD", "IP Video", "Capacity Management", "Monitoring"],
  },
  {
    company: "Charter Communications",
    title: "DevOps Engineer",
    dates: "May 2018 – Jan 2020",
    location: "Denver Tech Center, CO",
    highlights: [
      "Provision and maintain systems within a cloud environment utilizing DevOps tooling.",
      "Collaborate with development and operations groups to produce a platform for delivering software.",
      "Plan and work with teams to ensure infrastructure and configurations meet the needs of both groups.",
      "Document and validate changes made to automation and adhere to organizational coding standards.",
    ],
    tags: ["Cloud Infrastructure", "Automation", "DevOps Tooling"],
  },
  {
    company: "IBM",
    title: "Linux/Unix System Administrator",
    dates: "May 2016 – May 2018",
    location: "Boulder, CO",
    highlights: [
      "Deploy and maintain a virtual and physical Linux and Solaris baseline.",
      "Create scripts and packages to address system needs and ensure system stability using Puppet and IBM BigFix.",
      "Provide support for custom system applications.",
      "Regularly interface with customers to ensure quality of service is met.",
    ],
    tags: ["Linux / Solaris", "Puppet", "IBM BigFix", "Scripting"],
  },
  {
    company: "Raytheon",
    title: "Linux/Unix System Administrator",
    dates: "Jan 2013 – May 2016",
    location: "Aurora, CO",
    highlights: [
      "Deploy and maintain a virtual and physical Linux and Solaris baseline.",
      "Create scripts and packages for the baseline, set up a repository server, and ensure configurations remain stable and persistent.",
      "Stand up servers using in-house deployment software, VMware, and RHEV to support customer platforms.",
      "Provide support for custom system applications.",
      "Regularly interface with customers to ensure quality of service is met.",
    ],
    tags: ["Linux / Solaris", "VMware", "RHEV", "Package Management"],
  },
  {
    company: "ITEC",
    title: "Computer System Tech / Operating Sys Admin",
    dates: "Dec 2011 – Jan 2013",
    location: "Aurora, CO",
    highlights: [
      "Perform system administration on local and wide area networks across Unix, Linux, and Windows machines.",
      "Perform day-to-day maintenance activities including backup/recovery, performance tuning, scripting, and server/client monitoring.",
      "Work in an open environment with frequent direct interaction and collaboration with customers and peers.",
    ],
    tags: ["Unix / Linux / Windows", "Networking", "Performance Tuning"],
  },
  {
    company: "National Guard",
    title: "35G Geospatial Analyst",
    dates: "Jul 2010 – Jul 2017",
    location: "Denver, CO",
    highlights: ["Geospatial Analyst."],
    tags: ["Geospatial Analysis", "35G", "National Guard"],
  },
];
