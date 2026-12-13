/* Update this file to add TSAcademy DevOps projects as you finish them.
   Fields: title, status ("shipped" | "in-build"), tag (legacy: "shipped"|"devops"|"in-build"),
   track ("infrastructure" | "cybersecurity" | "cloud" | "devops"),
   blurb, stack (array), link (url or "#" if private). */
window.PROJECTS = [
  {
    title: "Let's Encrypt DNS-01 automation (win-acme), hybrid infra",
    status: "shipped",
    tag: "shipped",
    track: "cybersecurity",
    blurb: "Automated DNS-challenge provisioning and renewal across hybrid infrastructure. Cut certificate-management overhead ~90% and eliminated expiry outages.",
    stack: ["win-acme", "Let's Encrypt", "DNS-01", "Windows Server", "Monitoring"],
    link: null
  },
  {
    title: "HA multi-region network + VPN mesh (4 countries)",
    status: "shipped",
    tag: "shipped",
    track: "infrastructure",
    blurb: "High-availability, segmented network and VPN architecture for distributed staff across NG/UK/SA/LV + remote EU/US/Africa. Improved throughput and remote-admin performance.",
    stack: ["Fortinet", "MikroTik", "VPN", "VLAN segmentation", "HA"],
    link: null
  },
  {
    title: "Password-expiry automation + SharePoint reporting",
    status: "shipped",
    tag: "shipped",
    track: "cybersecurity",
    blurb: "Scheduled identity reporting that notifies users before expiry and publishes a live SharePoint report. Removed manual audit-chasing.",
    stack: ["PowerShell", "Entra ID", "SharePoint", "Task Scheduler"],
    link: null
  },
  {
    title: "Voting App: code to automatic deployment (TSAcademy Capstone 1)",
    status: "shipped",
    tag: "shipped",
    track: "devops",
    blurb: "Graded capstone: forked the multi-service voting app, containerized it safely (pinned images, non-root, .dockerignore), provisioned a K8s cluster with Terraform (destroyed + recreated from code), automated tests + Trivy scan + build/push per commit SHA in GitHub Actions, and deployed with Helm, including a deliberate bad release rolled back live.",
    stack: ["Docker", "Terraform", "GitHub Actions", "Trivy", "Helm", "K8s"],
    link: "https://github.com/Abrahamnosa23/example-voting-app"
  },
  {
    title: "Robot Shop: observable service with SLO + incident drill (TSAcademy Capstone 2)",
    status: "shipped",
    tag: "shipped",
    track: "devops",
    blurb: "Graded capstone on the Capstone 1 cluster: deployed ~12-service Robot Shop via Helm under load-gen; kube-prometheus-stack dashboard (requests/errors/latency) as code; Fluent Bit → Loki logs searchable by service/level; OpenTelemetry trace in Jaeger; availability SLO with error-budget policy, Slack alert + runbook; survived an instructor-led incident drill with blameless postmortem.",
    stack: ["Prometheus", "Grafana", "Fluent Bit/Loki", "OpenTelemetry/Jaeger", "SLOs", "Helm"],
    link: "devops.html"
  },
  {
    title: "Book Review App: 3-tier AWS reference architecture",
    status: "in-build",
    tag: "in-build",
    track: "cloud",
    blurb: "IN BUILD (TSAcademy): public ALB → app tier in private subnets → internal ALB → RDS Multi-AZ. Next: Terraform the VPC, containerize, add CI/CD. Architecture notes ship with the code.",
    stack: ["AWS VPC", "ALB", "ASG", "RDS", "Terraform ▸"],
    link: null
  },
  {
    title: "Proxmox homelab: infra-as-code playground",
    status: "in-build",
    tag: "in-build",
    track: "infrastructure",
    blurb: "IN BUILD: virtualized AD/DNS, Linux hosts, containers, k8s single-node, monitoring and backup drills. The lab where every TSAcademy module gets reproduced.",
    stack: ["Proxmox", "Linux", "AD/DNS", "Docker", "K8s ▸"],
    link: null
  }
];
