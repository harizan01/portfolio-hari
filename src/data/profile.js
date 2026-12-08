// All site copy lives here. Source: résumé dated 2026-09-27 (public/resume.pdf).
// Edit this file to update the site; components only handle layout.
import {
  ArrowLeftRight,
  BookOpen,
  Cloud,
  CreditCard,
  DatabaseBackup,
  GitBranch,
  Globe,
  Headset,
  Mail,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';

export const person = {
  name: 'Harikrishnan P R',
  short: 'Hari',
  role: 'DevOps Engineer',
  location: 'Calicut, Kerala, India',
  email: 'harikrishnanpr916@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harikrishnanpr916',
  github: 'https://github.com/harizan01',
  resume: '/resume.pdf',
  resumeFile: 'Harikrishnan-PR-Resume.pdf',
  siteHost: 'harikrishnanpr.vercel.app',
};

export const heroChips = [
  { text: 'Harikrishnan P R', cls: 'bg-ink text-cream' },
  { text: 'DevOps engineer', cls: 'bg-cream text-ink' },
  { text: 'Calicut → anywhere', cls: 'bg-butter text-ink' },
  { text: 'AWS + Azure certified', cls: 'bg-cobalt text-white' },
];

// the "response headers" in the hero terminal
export const heroHeaders = [
  { v: 'HTTP/1.1 200 OK' },
  { k: 'x-role', v: 'devops-engineer' },
  { k: 'x-fleet', v: '35+ client environments' },
  { k: 'x-clouds', v: 'aws, azure, on-prem' },
  { k: 'x-certs', v: 'aws-saa, az-104' },
  { k: 'x-coffee', v: 'required' },
];

export const heroLabels = [
  { text: 'role=devops', cls: 'bg-cobalt text-white', pos: '-left-10 top-4', delay: '0s' },
  { text: 'cloud=aws,azure', cls: 'bg-lilac text-ink', pos: '-right-6 -top-6', delay: '1.2s' },
  { text: 'oncall=true', cls: 'bg-tomato text-ink', pos: '-left-14 bottom-16', delay: '2.1s' },
  { text: 'region=calicut', cls: 'bg-butter text-ink', pos: '-right-10 bottom-28', delay: '0.6s' },
];

export const heroNotes = [
  { text: 'Runbook first. Then the fix.', color: 'bg-butter', rotate: -4 },
  { text: "If you haven't restored it, it isn't a backup.", color: 'bg-sky', rotate: 3 },
  { text: 'Boring prod is good prod ✓', color: 'bg-pink', rotate: -2 },
  { text: 'Root cause > restart.', color: 'bg-lilac', rotate: 5 },
];

export const aboutFacts = [
  { k: 'based in', v: 'Calicut, Kerala · open to relocation' },
  { k: 'certified', v: 'AWS SAA · Azure AZ-104' },
  { k: 'day job', v: 'Linux & Windows ops, CI/CD, migrations' },
  { k: 'obsessed with', v: 'backups that actually restore' },
];

export const stats = [
  { metric: 'fleet.environments', value: 35, suffix: '+', caption: 'StimesERP client deployments I keep running', color: '#1FC77E' },
  { metric: 'services.per_client', value: 20, suffix: '+', caption: '.NET microservices each, on MySQL, MongoDB and RabbitMQ', color: '#2E5BFF' },
  { metric: 'rca.reports', value: 100, suffix: '+', caption: 'evidence-based root-cause reports for the dev team', color: '#F2542D' },
  { metric: 'tunnel.servers', value: 12, caption: 'client Windows servers reached with zero inbound ports', color: '#8B6CFF' },
  { metric: 'hosts.assessed', value: 13, caption: 'production hosts taken through a vulnerability assessment', color: '#FFB020' },
  { metric: 'backup.interval', value: 5, suffix: 'h', caption: 'off-site backups for 13 SaaS tenant databases', color: '#2BA3FF' },
  { metric: 'paas.systems', value: 50, suffix: '+', caption: 'production systems on tbo365 Cloud, 24×7', color: '#1FC77E' },
  { metric: 'infra.cost', value: 30, prefix: '−', suffix: '%', caption: 'hosting cost vs. the previous setup (tbo365)', color: '#FF5FA8' },
];

// Colour per pipeline stage. Classes are spelled out in full so Tailwind can find them.
export const themes = {
  ink: {
    hex: '#0E0E10',
    panel: 'bg-ink text-cream',
    grid: 'dot-grid-light',
    sub: 'text-cream/70',
    chip: 'bg-cream text-ink',
    card: 'bg-cream text-ink shadow-[0_4px_0_0_#1FC77E]',
    tag: 'border-cream/40 text-cream',
    outline: 'rgba(255,248,236,0.16)',
  },
  tomato: {
    hex: '#F2542D',
    panel: 'bg-tomato text-ink',
    grid: 'dot-grid',
    sub: 'text-ink/75',
    chip: 'bg-ink text-cream',
    card: 'bg-cream text-ink shadow-hard',
    tag: 'border-ink text-ink',
    outline: 'rgba(14,14,16,0.2)',
  },
  cobalt: {
    hex: '#2E5BFF',
    panel: 'bg-cobalt text-white',
    grid: 'dot-grid-light',
    sub: 'text-white/80',
    chip: 'bg-ink text-cream',
    card: 'bg-white text-ink shadow-hard',
    tag: 'border-white/60 text-white',
    outline: 'rgba(255,255,255,0.22)',
  },
  amber: {
    hex: '#FFB020',
    panel: 'bg-warn text-ink',
    grid: 'dot-grid',
    sub: 'text-ink/75',
    chip: 'bg-ink text-cream',
    card: 'bg-cream text-ink shadow-hard',
    tag: 'border-ink text-ink',
    outline: 'rgba(14,14,16,0.18)',
  },
  navy: {
    hex: '#141A3C',
    panel: 'bg-navy text-cream',
    grid: 'dot-grid-light',
    sub: 'text-cream/70',
    chip: 'bg-cream text-ink',
    card: 'bg-cream text-ink shadow-hard',
    tag: 'border-cream/40 text-cream',
    outline: 'rgba(255,248,236,0.14)',
  },
};

// Career as a CI pipeline, oldest stage first. The page shows the stage panels newest first.
// title: strings are plain words, { em } is the italic serif accent.
export const stages = [
  {
    num: '01',
    id: 'fedserv',
    short: 'Fedserv',
    org: 'Fedserv, Federal Bank',
    role: 'Technical Coordinator – Credit Card Systems',
    place: 'Kakkanad, India',
    period: 'Aug 2023 – Dec 2023',
    year: '2023',
    status: 'passed',
    theme: 'navy',
    title: ['First incidents,', { em: 'in a bank' }, '.'],
    points: [
      'Resolved 95% of production incidents on the credit-card onboarding system within SLA.',
      'Cut average resolution time by 35% by standardising escalation workflows.',
    ],
    icon: CreditCard,
  },
  {
    num: '02',
    id: 'cloudthat',
    short: 'CloudThat',
    org: 'CloudThat Technologies',
    role: 'DevOps Trainee – Cloud & DevOps Job Guarantee Program (full-time)',
    place: 'Online – Bengaluru',
    period: '2024',
    year: '2024',
    status: 'passed',
    theme: 'amber',
    title: ['Learning by', { em: 'breaking' }, 'things.'],
    points: [
      'Intensive, instructor-led labs: EC2, VPC, IAM, S3, RDS, Docker, Kubernetes, Terraform, Ansible and Jenkins.',
      'Built lab projects end-to-end — from networking and IAM through containers and automated CI/CD.',
      'Prepared for AWS Solutions Architect – Associate and Azure Administrator (AZ-104). Both since earned.',
    ],
    icon: BookOpen,
  },
  {
    num: '03',
    id: 'tbo',
    short: 'Team Back Office',
    org: 'Team Back Office',
    role: 'DevOps Engineer',
    place: 'Calicut, India',
    period: 'Jan 2025 – Dec 2025',
    year: '2025',
    status: 'passed',
    theme: 'cobalt',
    title: ['A PaaS that', { em: 'paid for itself' }, '.'],
    intro:
      'Architected and operated tbo365 Cloud — a self-hosted PaaS across 7 servers supporting 50+ production systems with 24×7 availability, at 30% lower infrastructure cost than the previous hosting.',
    highlights: [
      { tag: 'ci/cd', title: 'Pipelines that cut deploy time 40%', body: 'Azure DevOps, Jenkins and GitHub Actions pipelines for multiple applications.' },
      { tag: 'iac', title: 'Environments as code', body: 'Provisioned production and staging on Azure and AWS with Terraform and Ansible.' },
      { tag: 'containers', title: 'Kubernetes in production', body: 'Deployments, Services, Ingress, ConfigMaps and Secrets, with images in a private registry.' },
      { tag: 'observability', title: 'Found the OOM, then made it page', body: 'Prometheus, Grafana, Azure Monitor and ELK; fixed production OOM failures through Linux memory profiling and added alerting.' },
      { tag: 'security', title: 'Hardened by default', body: 'IAM hardening, security groups, TLS and secrets management across pipelines and infrastructure — with architecture diagrams and runbooks kept current.' },
    ],
    tags: ['Frappe Press', 'Kubernetes', 'Docker', 'Terraform', 'Ansible', 'Azure DevOps', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'ELK'],
    stickers: [Server, GitBranch, ShieldCheck],
    icon: Cloud,
  },
  {
    num: '04',
    id: 'vanguard',
    short: 'Vanguard',
    org: 'Vanguard Systems and Solutions LLC',
    role: 'Cloud & Infrastructure Engineer',
    place: 'Abu Dhabi, UAE',
    period: 'Jan 2026 – Apr 2026',
    year: '2026',
    status: 'passed',
    theme: 'tomato',
    title: ['Built the cloud', { em: 'from scratch' }, '.'],
    highlights: [
      { tag: 'aws · m365', title: 'AWS and Microsoft 365 from zero', body: 'IAM, user access, licensing and authentication — plus the infrastructure standards to go with them.' },
      { tag: 'hosting', title: 'Production web hosting', body: 'EC2, S3, VPC and CloudWatch; Nginx with TLS lifecycle, DNS and uptime monitoring for every client-facing site.' },
      { tag: 'ci/cd', title: 'Pipeline for the website rebuild', body: 'Designed the CI/CD pipeline and hosting environment for the company website modernisation.' },
      { tag: 'email', title: 'Mail that actually lands', body: 'Diagnosed corporate email deliverability failures and fixed them with SPF, DKIM and DMARC — no escalation needed.' },
    ],
    tags: ['AWS', 'Microsoft 365', 'EC2', 'VPC', 'CloudWatch', 'Nginx', 'TLS', 'DNS', 'SPF · DKIM · DMARC'],
    stickers: [Globe, Mail, Cloud],
    icon: Globe,
  },
  {
    num: '05',
    id: 'ionob',
    short: 'IONOB · StimesERP',
    org: 'IONOB — StimesERP',
    orgUrl: 'https://stimes.pro',
    role: 'DevOps Engineer',
    place: 'Calicut, India',
    period: 'May 2026 – Present',
    year: 'now',
    status: 'running',
    theme: 'ink',
    title: ['35+ environments, kept', { em: 'boring' }, '.'],
    intro:
      'I run production infrastructure for StimesERP, a .NET microservices HR & payroll platform: 35+ client deployments, each with 20+ services on MySQL, MongoDB and RabbitMQ — spread across AWS EC2/RDS, Azure, client-owned Windows Server/IIS and a multi-tenant SaaS.',
    highlights: [
      { tag: 'migrations', title: 'v2.0 → v3.0, on Linux and Windows/IIS', body: 'Led production platform migrations — database migration, service cutover and rollback planning. Wrote the migration runbook and night-of checklists now used for every cutover.' },
      { tag: 'access', title: 'Reverse SSH tunnel hub', body: 'Key-only access to 12 client Windows servers behind NAT with no inbound ports, plus a runbook for hub failure and tunnel recovery.' },
      { tag: 'security', title: 'Vulnerability assessment, 13 hosts', body: 'Assessed 13 production hosts, closed the critical findings with zero downtime, and delivered a risk-ranked remediation plan for the rest.' },
      { tag: 'backups', title: 'Off-site backups, isolated per client', body: '13 SaaS tenant databases to S3-compatible storage every 5 hours — retention-managed and size-verified, so no client’s data can be restored into another’s.' },
      { tag: 'incidents', title: '100+ root-cause reports', body: 'Service crashes, 502/504 bursts, connection-pool exhaustion, data-loss recovery — diagnosed end-to-end and written up with evidence for the developers.' },
      { tag: 'ci/cd', title: 'Self-hosted GitLab CI', body: 'Tuned a local Docker runner and diagnosed package-registry and job-deadlock failures that were blocking .NET builds.' },
      { tag: 'cloud', title: 'On-prem → AWS, on paper first', body: 'Planned a client’s move to EC2, RDS, S3 and ALB behind Route 53, and consolidated an internal Proxmox host onto bare-metal Ubuntu.' },
    ],
    tags: ['AWS EC2 / RDS', 'Azure', 'Windows Server / IIS', 'Ubuntu / systemd', 'Nginx', 'MySQL', 'MongoDB', 'RabbitMQ', 'GitLab CI', '.NET'],
    stickers: [DatabaseBackup, Network, Headset],
    icon: ArrowLeftRight,
  },
];

export const projects = [
  {
    name: 'Frappe Bench Auto-Installer',
    path: '~/frappe-bench-installer',
    blurb: 'Idempotent Bash script that takes a fresh machine to a working Frappe/ERPNext bench: dependencies, MariaDB, Python environment and bench initialisation. Safe to re-run.',
    tags: ['Bash', 'Frappe', 'ERPNext', 'MariaDB'],
    link: { label: 'View on GitHub', href: 'https://github.com/harizan01/frappe-bench-installer' },
    bar: 'bg-mint',
    term: [
      ['$', './install-bench.sh'],
      ['✓', 'system dependencies'],
      ['✓', 'mariadb configured'],
      ['✓', 'python environment'],
      ['✓', 'bench init frappe-bench'],
      ['↻', 'run again → nothing to do'],
    ],
  },
  {
    name: 'AWS Multi-Tier HA Architecture',
    path: '~/aws-multi-tier-ha',
    blurb: 'EC2, EKS, ALB, RDS, VPC and CloudFront across multiple Availability Zones, with automated failover.',
    tags: ['AWS', 'EKS', 'ALB', 'RDS', 'CloudFront'],
    bar: 'bg-sky',
    flow: ['CloudFront', 'ALB', 'EKS · EC2 (AZ-a | AZ-b)', 'RDS Multi-AZ'],
  },
  {
    name: 'Serverless Fire Detection Pipeline',
    path: '~/fire-detection',
    blurb: 'Lambda, S3, Rekognition, DynamoDB and SNS for real-time image detection and alerting.',
    tags: ['Lambda', 'Rekognition', 'DynamoDB', 'SNS'],
    bar: 'bg-peach',
    flow: ['S3 upload', 'Lambda', 'Rekognition', 'DynamoDB', 'SNS alert'],
  },
  {
    name: 'Ops Automation with n8n',
    path: '~/n8n-ops',
    blurb: 'Routes Azure Monitor alerts and GitHub webhooks to WhatsApp, so the right person hears about it first.',
    tags: ['n8n', 'Azure Monitor', 'GitHub', 'WhatsApp'],
    bar: 'bg-lilac',
    flow: ['Azure Monitor · GitHub', 'n8n', 'WhatsApp'],
  },
];

export const skills = [
  { group: 'Cloud', items: ['AWS', 'EC2', 'RDS', 'S3', 'Lambda', 'VPC', 'IAM', 'ALB', 'Route 53', 'CloudFront', 'CloudWatch', 'EKS', 'Microsoft Azure', 'S3-compatible storage (Hetzner)'] },
  { group: 'CI/CD & IaC', items: ['GitLab CI (self-hosted runners)', 'GitHub Actions', 'Azure DevOps', 'Jenkins', 'Terraform', 'Ansible'] },
  { group: 'Containers', items: ['Docker', 'Kubernetes (EKS)', 'Private container registries'] },
  { group: 'Servers & runtime', items: ['Ubuntu / Linux (systemd)', 'Windows Server 2019/2022 (IIS)', 'Nginx', 'certbot / TLS', '.NET microservices', 'Proxmox'] },
  { group: 'Data & messaging', items: ['MySQL / Amazon RDS', 'MongoDB', 'RabbitMQ', 'Redis'], note: 'tuning, backup, restore and migration' },
  { group: 'Monitoring', items: ['Prometheus', 'Grafana', 'CloudWatch', 'Azure Monitor', 'ELK Stack'] },
  { group: 'Security', items: ['IAM hardening', 'ufw · SG · NSG', 'SSH key management', 'Secrets handling', 'SPF / DKIM / DMARC', 'Vulnerability assessment'] },
  { group: 'Scripting', items: ['Bash', 'PowerShell', 'Python (Boto3)', 'SQL'] },
];

export const marquee = ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Ansible', 'GitLab CI', 'Docker', 'Nginx', 'Windows Server / IIS', 'MySQL', 'Prometheus', 'Grafana', 'Bash', 'PowerShell', 'Python'];

export const certs = [
  { img: '/aws-cert-badge.png', code: 'aws · associate', name: 'Solutions Architect – Associate', issuer: 'Amazon Web Services', tilt: '-rotate-6' },
  { img: '/azure-cert-badge.png', code: 'microsoft · az-104', name: 'Azure Administrator Associate', issuer: 'Microsoft', tilt: 'rotate-6' },
];

export const education = {
  degree: 'B.Tech, Electronics & Communication Engineering',
  school: 'APJ Abdul Kalam Technological University (KTU), Kerala',
  period: '2019 – 2023',
};
