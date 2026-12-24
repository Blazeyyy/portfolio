// Single source of truth for all portfolio content.
// Every fact below is taken from Adith Krishna's resume. Do not add claims that are not in the resume.
// Client confidentiality: the airline client is described only as a German airline. Do not add its name,
// internal project names, airline codes or revenue figures.

export const profile = {
  name: 'Adith Krishna',
  title: 'Azure Data Engineer',
  company: 'LTIMindtree',
  location: 'Bengaluru, India',
  email: 'adithkrishna59955@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adith-krishna',
  // The resume lists no GitHub profile. Set this to a URL to show a GitHub link in the hero and contact section.
  github: '' as string,
  resumeUrl: '/Adith_Krishna_Data_Engineer_Resume.pdf',
  resumeFileName: 'Adith_Krishna_Data_Engineer_Resume.pdf',
  summary:
    'Data Engineer with 2.5+ years building and supporting production Azure data platforms at LTIMindtree.',
  intro:
    "I support 40+ Spark pipelines on Kubernetes (AKS) behind a leading German airline group's fare pricing platform, and have built 25+ ETL/ELT pipelines with Azure Data Factory, Microsoft Fabric and PySpark.",
}

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats = [
  { value: '40+', label: 'Spark pipelines supported on AKS' },
  { value: '25+', label: 'ETL/ELT pipelines built' },
  { value: '14%', label: 'Faster slowest pipeline after Spark tuning' },
  { value: '35%', label: 'Faster daily refresh with incremental loads' },
]

export const heroTech = ['Azure Data Factory', 'PySpark', 'Spark on AKS', 'Microsoft Fabric', 'ADLS Gen2', 'Synapse Analytics']

export type CaseStudy = {
  id: string
  client: string
  name: string
  period: string
  tag: string
  summary: string
  highlight: { value: string; label: string }
  architecture: { label: string; sub?: string }[]
  stack: string[]
  work: { lead: string; text: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'airline',
    client: 'Leading German airline group',
    name: 'Revenue Management Platform',
    period: 'Mar 2026 – Present',
    tag: 'Fare pricing · Spark on AKS',
    summary:
      'Spark platform on AKS that computes price elasticity curves and buy-down adjusted fares for 1,000+ markets across the airline group.',
    highlight: { value: '7h → 6h', label: 'Slowest fare pipeline, after Spark tuning' },
    architecture: [
      { label: 'Azure Data Factory', sub: 'Scheduling' },
      { label: 'Spark on AKS', sub: 'Scala / PySpark' },
      { label: 'ADLS Gen2 · Cosmos DB', sub: 'Source-to-target stores' },
      { label: 'Downstream pricing', sub: 'Dependent runs' },
    ],
    stack: ['Spark (Scala/PySpark)', 'AKS', 'Azure Data Factory', 'ADLS Gen2', 'Cosmos DB', 'Azure DevOps', 'Azure Monitor', 'KQL'],
    work: [
      {
        lead: 'Operate at scale',
        text: 'Support 40+ scheduled Spark pipelines (Scala and PySpark) in production and lower environments, with 20+ jobs running concurrently across ingestion, data provisioning, segmentation and fare extraction.',
      },
      {
        lead: 'Performance tuning',
        text: 'Cut the slowest fare pipeline from 7 to 6 hours (14%) by profiling Spark stages and resizing executor memory, cores and shuffle partitions, giving downstream pricing runs an extra hour of buffer.',
      },
      {
        lead: 'Failure recovery',
        text: 'Diagnose and recover 15 to 20 failed jobs a month with kubectl and KQL (schema mismatches, missing partitions, executor OOM, Cosmos DB RU throttling) without breaking downstream dependencies.',
      },
      {
        lead: 'Root-cause analysis',
        text: 'Traced a Scala writer job that failed 2 to 3 times a week to the ADLS Gen2 temp folder rename after compute, isolating the fix to the write and commit stage.',
      },
      {
        lead: 'Zero-downtime migration',
        text: 'Migrated the Top O&D and Segmentation modules to a new airline tenant by reconfiguring spark-submit parameters, ADLS Gen2 containers and output paths, then validated the full data flow in UAT.',
      },
      {
        lead: 'Operations handbooks',
        text: 'Co-authored the handbooks for all 40+ pipelines (data flows, source-to-target mappings, failure playbooks), cutting onboarding for new team members from 3 weeks to 1.',
      },
    ],
  },
  {
    id: 'mslearn',
    client: 'Microsoft',
    name: 'Microsoft Learn (Skilling Track)',
    period: 'May 2024 – Feb 2026',
    tag: 'Enterprise analytics · Azure ETL/ELT',
    summary: "Analytics pipelines for Microsoft Learn's global learning and certification data.",
    highlight: { value: '~40 GB', label: 'Learning and certification data moved a day' },
    architecture: [
      { label: 'Source data', sub: 'Learning & certification' },
      { label: 'ADF / Fabric', sub: 'ETL/ELT pipelines' },
      { label: 'PySpark + Synapse SQL', sub: 'Transform & validate' },
      { label: 'ADLS Gen2 → Power BI', sub: 'Curated layers & reports' },
    ],
    stack: ['Azure Data Factory', 'Microsoft Fabric', 'Azure Synapse Analytics', 'ADLS Gen2', 'PySpark', 'SQL', 'Power BI'],
    work: [
      {
        lead: 'Pipelines',
        text: 'Built and maintained 25+ ETL/ELT pipelines in Azure Data Factory and Microsoft Fabric, moving about 40 GB of learning and certification data a day into curated ADLS Gen2 layers.',
      },
      {
        lead: 'Incremental loads',
        text: 'Wrote PySpark transformations and tuned Synapse SQL for cleansing, joins and aggregations, and switched key tables from full to incremental loads, cutting daily refresh time by 35%.',
      },
      {
        lead: 'Data quality',
        text: 'Added data quality checks (nulls, duplicates, schema drift, source-to-target reconciliation) across 30+ source tables, reducing data issues raised by report owners by 60%.',
      },
      {
        lead: 'Reliability',
        text: 'Partnered with analytics teams to fix pipeline failures and keep 12 critical Power BI reports on time.',
      },
    ],
  },
]

// Personal project on public NYC TLC data. Facts come from its public repo and pipeline run,
// not from client work. Keep it labelled as a personal project.
export type PersonalProject = {
  id: string
  name: string
  tag: string
  summary: string
  highlight: { value: string; label: string }
  architecture: { label: string; sub?: string }[]
  points: { lead: string; text: string }[]
  stack: string[]
  repoUrl: string
  liveUrl: string
}

export const personalProjects: PersonalProject[] = [
  {
    id: 'nyc-taxi-lakehouse',
    name: 'NYC Taxi Lakehouse',
    tag: 'Personal project · public data · PySpark + Delta Lake',
    summary:
      'A medallion lakehouse pipeline on the public NYC yellow taxi trip records, with data quality checks on every run and a live dashboard built from the gold tables.',
    highlight: { value: '11.2M', label: 'Raw trip rows processed, every row reconciled' },
    architecture: [
      { label: 'NYC TLC Parquet', sub: 'Monthly source files' },
      { label: 'Bronze', sub: 'Schema pinned + lineage' },
      { label: 'Silver', sub: 'Validate, dedupe, MERGE' },
      { label: 'Gold + checks', sub: 'Aggregates, 7 DQ checks' },
      { label: 'Live dashboard', sub: 'Monthly refresh' },
    ],
    points: [
      {
        lead: 'Idempotent loads',
        text: 'Month-scoped replaceWhere writes and a MERGE upsert on a hashed trip key, so re-running any month never creates duplicates.',
      },
      {
        lead: 'Schema drift',
        text: 'Bronze pins every month to one schema, handling type changes between files and new 2025 columns such as the congestion pricing fee.',
      },
      {
        lead: 'Data quality',
        text: 'Bad rows go to a quarantine table with a reason, and a reconciliation check proves every raw row is accounted for. Critical failures stop the run.',
      },
      {
        lead: 'Tested and scheduled',
        text: 'Unit and Delta end-to-end tests in GitHub Actions CI, plus a monthly scheduled run on real data that refreshes the dashboard.',
      },
    ],
    stack: ['PySpark', 'Delta Lake', 'Medallion architecture', 'pytest', 'GitHub Actions', 'Chart.js'],
    repoUrl: 'https://github.com/Blazeyyy/nyc-taxi-lakehouse',
    liveUrl: '/projects/nyc-taxi-lakehouse/',
  },
]

export const experience = {
  role: 'Data Engineer',
  company: 'LTIMindtree',
  location: 'Bengaluru, India',
  period: 'May 2024 – Present',
  engagements: [
    { client: 'Leading German airline group', project: 'Revenue Management Platform', period: 'Mar 2026 – Present', link: '#airline' },
    { client: 'Microsoft', project: 'Microsoft Learn (Skilling Track)', period: 'May 2024 – Feb 2026', link: '#mslearn' },
  ],
}

export const awards = [
  { name: 'Highest Performer Award', issuer: 'LTIMindtree', year: '2026' },
  { name: 'Rapid Delivery Recognition', issuer: 'LTIMindtree', year: '2025' },
]

export type SkillGroup = { title: string; icon: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['Python', 'SQL', 'PySpark', 'Scala (working knowledge)', 'Java'] },
  {
    title: 'Big Data',
    icon: 'cpu',
    items: ['Apache Spark (Spark SQL, DataFrame API)', 'spark-submit tuning', 'Partitioning', 'Parquet'],
  },
  {
    title: 'Azure & BI',
    icon: 'cloud',
    items: ['Data Factory', 'ADLS Gen2', 'Synapse', 'Microsoft Fabric', 'Cosmos DB (Cassandra API)', 'AKS', 'Power BI'],
  },
  {
    title: 'DevOps & Monitoring',
    icon: 'activity',
    items: ['Azure DevOps', 'Git', 'Kubernetes (kubectl)', 'Linux', 'Azure Monitor', 'Log Analytics (KQL)'],
  },
  {
    title: 'Practices',
    icon: 'workflow',
    items: ['ETL/ELT', 'Incremental loads', 'Data quality', 'Cloud migration', 'Performance tuning', 'Root cause analysis'],
  },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Vellore Institute of Technology, Chennai',
  period: '2019 – 2023',
}

export const certifications = [
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', status: 'Certified' },
  { name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)', issuer: 'Microsoft', status: 'In progress' },
  { name: 'Azure Synapse Analytics (L1, L2), Python', issuer: 'LTIMindtree internal', status: 'Training' },
]
