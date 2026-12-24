// Single source of truth for all portfolio content.
// Every fact below is taken from Adith Krishna's resume. Do not add claims that are not in the resume.
// Client confidentiality: the airline client is described only as a German airline. Do not add its name,
// internal project names, airline codes or revenue figures.

export const profile = {
  name: 'Adith Krishna',
  title: 'Azure Data Engineer',
  company: 'LTI Mindtree',
  location: 'Bengaluru, India',
  email: 'adithkrishna59955@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adith-krishna',
  // The resume lists no GitHub profile. Set this to a URL to show a GitHub link in the hero and contact section.
  github: '' as string,
  resumeUrl: '/Adith_Krishna_Data_Engineer_Resume.pdf',
  resumeFileName: 'Adith_Krishna_Data_Engineer_Resume.pdf',
  summary:
    'Data Engineer with 2.5+ years at LTI Mindtree, building, migrating and running production data pipelines on Microsoft Azure for Microsoft and a leading German airline.',
  intro:
    'I keep Spark pipelines reliable in production: PySpark, Spark on AKS, Azure Data Factory, Microsoft Fabric and Synapse.',
}

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats = [
  { value: '2.5+', label: 'Years in production data engineering' },
  { value: '40+', label: 'Spark pipelines supported on AKS' },
  { value: '1,000+', label: 'Airline markets priced daily' },
  { value: '1 hr', label: 'Cut from a 7-hour pipeline run' },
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
    client: 'Leading German airline',
    name: 'Airline Revenue Management Platform',
    period: "Mar '26 – Present",
    tag: 'Revenue management · Spark on AKS',
    summary:
      'Azure platform that calculates price-elasticity curves and buy-down adjusted fares for 1,000+ markets across the airline group, every day, from a landscape of dependent Spark jobs.',
    highlight: { value: '7h → 6h', label: 'Pipeline run time after Spark tuning' },
    architecture: [
      { label: 'Azure Data Factory', sub: 'Scheduling' },
      { label: 'Spark on AKS', sub: 'Scala / PySpark' },
      { label: 'ADLS Gen2 · Cosmos DB', sub: 'Source-to-target stores' },
      { label: 'Downstream jobs', sub: 'Dependent pipelines' },
    ],
    stack: ['Spark (Scala/PySpark)', 'AKS', 'Azure Data Factory', 'ADLS Gen2', 'Cosmos DB', 'Azure DevOps', 'Azure Monitor', 'KQL'],
    work: [
      {
        lead: 'Operate at scale',
        text: 'Maintain and support 40+ scheduled production and non-production Spark pipelines, with 20+ jobs running concurrently, across ingestion, data provisioning, segmentation and fare extraction.',
      },
      {
        lead: 'Spark tuning',
        text: 'Tuned driver and executor resources and spark-submit settings for long-running jobs, cutting a 7-hour pipeline run by 1 hour (~14%).',
      },
      {
        lead: 'Cloud migration',
        text: 'Migrate core platform modules to a new airline tenant by reconfiguring spark-submit parameters, ADLS Gen2 containers and output paths, then validate the end-to-end data flow in UAT.',
      },
      {
        lead: 'Root-cause analysis',
        text: 'Found the root cause of a recurring Scala writer-job failure through code-level analysis, tracing it to the ADLS Gen2 temp-folder rename after compute and narrowing the fix to the write/commit stage.',
      },
      {
        lead: 'Failure diagnosis',
        text: 'Investigate Spark job failures on AKS with kubectl and KQL on Log Analytics: schema errors, missing input partitions, executor out-of-memory and Cosmos DB RU throttling.',
      },
      {
        lead: 'Runbooks & incidents',
        text: 'Co-authored the platform Operations Handbooks and own incident follow-through: verify downstream delivery, share status and root cause, and escalate platform issues.',
      },
    ],
  },
  {
    id: 'mslearn',
    client: 'Microsoft',
    name: 'Microsoft Learn Analytics',
    period: "May '24 – Feb '26",
    tag: 'Enterprise analytics · Azure ETL/ELT',
    summary:
      "Analytics for Microsoft Learn's global learning and certification data, built on curated, validated layers in ADLS Gen2.",
    highlight: { value: 'ETL/ELT', label: 'End-to-end pipelines in ADF and Fabric' },
    architecture: [
      { label: 'Source data', sub: 'Learning & certification' },
      { label: 'ADF / Fabric', sub: 'ETL/ELT pipelines' },
      { label: 'PySpark + Synapse SQL', sub: 'Transform & validate' },
      { label: 'ADLS Gen2', sub: 'Curated layers' },
    ],
    stack: ['Azure Data Factory', 'Microsoft Fabric', 'Azure Synapse Analytics', 'ADLS Gen2', 'PySpark', 'SQL'],
    work: [
      {
        lead: 'Pipelines',
        text: 'Built and maintained end-to-end ETL/ELT pipelines in Azure Data Factory and Microsoft Fabric, loading learning and certification data into curated ADLS Gen2 layers for reporting.',
      },
      {
        lead: 'Transformations',
        text: 'Wrote PySpark transformations and tuned Synapse SQL for cleansing, schema standardization, joins, aggregations and incremental loads.',
      },
      {
        lead: 'Data quality',
        text: 'Implemented data-quality checks (nulls, duplicates, schema and reconciliation) to stop bad records from reaching downstream reports.',
      },
      {
        lead: 'Reliability',
        text: 'Worked with product, analytics and platform teams to resolve pipeline failures and keep business-critical reports accurate and on schedule.',
      },
    ],
  },
]

export const experience = {
  role: 'Data Engineer',
  company: 'LTI Mindtree',
  location: 'Bengaluru',
  period: "May '24 – Present",
  engagements: [
    { client: 'Leading German airline', project: 'Airline Revenue Management Platform', period: "Mar '26 – Present", link: '#airline' },
    { client: 'Microsoft', project: 'Microsoft Learn (Skilling Track)', period: "May '24 – Feb '26", link: '#mslearn' },
  ],
}

export const awards = [
  { name: 'Highest Performer Award', issuer: 'LTI Mindtree', year: '2026' },
  { name: 'Rapid Delivery Recognition', issuer: 'LTI Mindtree', year: '2025' },
]

export type SkillGroup = { title: string; icon: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['Python', 'SQL', 'PySpark', 'Scala (working knowledge)', 'Java'] },
  {
    title: 'Big Data',
    icon: 'cpu',
    items: ['Apache Spark (DataFrame API, Spark SQL)', 'spark-submit', 'Partitioning', 'Parquet'],
  },
  {
    title: 'Azure',
    icon: 'cloud',
    items: ['Azure Data Factory', 'ADLS Gen2', 'Synapse Analytics', 'Microsoft Fabric', 'Cosmos DB (Cassandra API)', 'AKS'],
  },
  {
    title: 'Data Engineering',
    icon: 'workflow',
    items: ['ETL/ELT pipelines', 'Cloud data migration', 'Data quality & validation', 'Root-cause analysis', 'Performance tuning'],
  },
  { title: 'DevOps', icon: 'git', items: ['Azure DevOps', 'Git', 'Kubernetes (kubectl)', 'Linux'] },
  { title: 'Monitoring & Analytics', icon: 'activity', items: ['Azure Monitor', 'Log Analytics (KQL)', 'Power BI'] },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Vellore Institute of Technology, Chennai',
  period: '2019 – 2023',
}

export const certifications = [
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', status: 'Certified' },
  { name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)', issuer: 'Microsoft', status: 'In progress' },
  { name: 'Azure Synapse Analytics (L1, L2) and Python', issuer: 'LTI Mindtree', status: 'Training' },
]
