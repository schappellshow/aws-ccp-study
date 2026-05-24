import { useState, useEffect } from "react";

const MODULES = [
  {
    id: 1, title: "Cloud Concepts & What is Cloud?", icon: "☁️", category: "Foundation",
    summary: "Cloud computing is the practice of using a network of remote servers hosted on the internet to store, manage, and process data. AWS is the leading cloud service provider (CSP). Key evolution: Dedicated → VPS → Shared Hosting → Cloud Hosting (distributed computing).",
    keyPoints: [
      "Cloud computing: on-demand delivery of IT resources over the internet with pay-as-you-go pricing",
      "AWS became a CSP in 2006 — first services were SQS (2004), S3 (March 2006), EC2 (August 2006)",
      "A CSP has: multiple services, unified API, metered billing, rich monitoring, IaaS offering, IaC automation",
      "Cloud Deployment Models: Public (cloud-native), Private (on-premises/OpenStack), Hybrid (both), Cross-cloud (multi-cloud)",
      "Types of cloud computing: IaaS (EC2), PaaS (Elastic Beanstalk), SaaS (Gmail, Office 365)",
      "Evolution of compute: Dedicated → Virtual Machines → Containers → Functions (serverless)"
    ],
    flashcards: [
      { q: "What does IaaS stand for and give an AWS example?", a: "Infrastructure as a Service — e.g., Amazon EC2. You manage OS and above; AWS manages hardware." },
      { q: "What does PaaS stand for and give an AWS example?", a: "Platform as a Service — e.g., Elastic Beanstalk. You manage only your application; AWS manages everything else." },
      { q: "What does SaaS stand for and give an example?", a: "Software as a Service — e.g., Gmail, Salesforce. The vendor manages everything; you just use the app." },
      { q: "What are the 3 cloud deployment models?", a: "Public Cloud (all on AWS), Private Cloud (on-premises/OpenStack), Hybrid Cloud (both connected)" },
      { q: "When did AWS launch its first service?", a: "SQS launched in 2004; S3 and EC2 launched in 2006. AWS officially became a CSP in 2006." },
      { q: "What makes a company a Cloud Service Provider (CSP)?", a: "Multiple cloud services, chained together, accessible via a single unified API, metered billing, rich monitoring, IaaS offering, and IaC automation." }
    ],
    quiz: [
      { q: "Which cloud service model gives you the MOST control over the infrastructure?", options: ["SaaS", "PaaS", "IaaS", "FaaS"], answer: 2 },
      { q: "A company uses AWS but keeps sensitive data on local servers connected via VPN. What deployment model is this?", options: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"], answer: 2 },
      { q: "Which was AWS's FIRST ever service?", options: ["EC2", "S3", "SQS", "RDS"], answer: 2 },
      { q: "Elastic Beanstalk is an example of which service model?", options: ["IaaS", "PaaS", "SaaS", "FaaS"], answer: 1 }
    ]
  },
  {
    id: 2, title: "Seven Advantages of Cloud", icon: "⭐", category: "Foundation",
    summary: "AWS defines 7 key advantages of cloud computing. These map to AWS's updated 'Benefits of Cloud' framework. Understanding these is critical for the CCP exam.",
    keyPoints: [
      "1. Cost Effective — Pay only for what you consume. No upfront cost, on-demand pricing",
      "2. Global — Launch workloads anywhere in the world. Choose a region",
      "3. Secure — Cloud provider handles physical security. Services can be secure by default",
      "4. Reliable — Data backup, disaster recovery, data replication, fault tolerance",
      "5. Scalable — Increase or decrease resources and services based on demand",
      "6. Elastic — Automate scaling during spikes AND drops in demand",
      "7. Current — Underlying hardware and managed software is patched/upgraded by the CSP without interruption",
      "Original AWS six advantages: Trade CapEx for OpEx; Economies of scale; Stop guessing capacity; Speed & agility; Stop spending on data centers; Go global in minutes"
    ],
    flashcards: [
      { q: "What does CapEx mean in cloud context?", a: "Capital Expenditure — upfront spending on physical infrastructure (servers, data centers). On-premise model." },
      { q: "What does OpEx mean in cloud context?", a: "Operational Expenditure — ongoing pay-as-you-go costs. Cloud model. No upfront investment." },
      { q: "What is elasticity in cloud computing?", a: "The ability to automatically scale resources BOTH up AND down based on current demand." },
      { q: "What does 'Current' mean as a cloud advantage?", a: "AWS patches, upgrades, and replaces underlying hardware and managed software without interrupting your service." },
      { q: "Name the 7 advantages of cloud (Andrew Brown's list):", a: "Cost Effective, Global, Secure, Reliable, Scalable, Elastic, Current" }
    ],
    quiz: [
      { q: "A startup avoids buying servers and pays monthly AWS bills instead. This is an example of:", options: ["Increasing CapEx", "Trading CapEx for OpEx", "Decreasing OpEx", "Avoiding all costs"], answer: 1 },
      { q: "Which cloud advantage allows a company to handle unexpected traffic spikes automatically?", options: ["Global reach", "Elasticity", "CapEx reduction", "Data center proximity"], answer: 1 },
      { q: "Which advantage means AWS handles hardware patches without downtime for you?", options: ["Reliable", "Scalable", "Current", "Cost Effective"], answer: 2 },
      { q: "Which of the original '6 advantages' refers to deploying in new regions quickly?", options: ["Trade CapEx for OpEx", "Economies of scale", "Stop guessing capacity", "Go global in minutes"], answer: 3 }
    ]
  },
  {
    id: 3, title: "AWS Global Infrastructure", icon: "🌍", category: "Foundation",
    summary: "AWS's physical backbone: Regions, Availability Zones, Edge Locations, Local Zones, and Wavelength Zones. Understanding geography is critical for resilient, low-latency architecture.",
    keyPoints: [
      "Region: Geographically distinct location consisting of 2+ AZs. E.g., us-east-1 (N. Virginia)",
      "us-east-1 is special: first region, most services available, all billing data appears here",
      "Availability Zone (AZ): One or more discrete data centers with redundant power/networking. Generally 3 per region",
      "AZs are within 100km / 60 miles of each other; connected via low-latency (<10ms) links",
      "Edge Locations: Data centers that cache popular content (used by CloudFront CDN)",
      "Regional Edge Caches: Larger caches for less popular files, reduce full round trips",
      "Local Zones: Data centers near densely populated areas for single-digit millisecond latency",
      "Wavelength Zones: Edge computing on 5G networks (Verizon, Vodafone, KDDI, SK Telecom)",
      "4 factors for choosing a region: Regulatory compliance, Cost, Service availability, Latency to end users",
      "AWS has 39 launched regions (as of course recording)"
    ],
    flashcards: [
      { q: "What is an AWS Region?", a: "A geographically distinct location containing multiple (usually 3) isolated Availability Zones. E.g., us-east-1 = N. Virginia." },
      { q: "What is an Availability Zone?", a: "One or more discrete data centers within a region with redundant power, networking, and connectivity. Represented as us-east-1a, 1b, 1c, etc." },
      { q: "What are Edge Locations used for?", a: "Caching popular content via Amazon CloudFront CDN to reduce latency for end users worldwide." },
      { q: "What 4 factors determine region choice?", a: "1) Regulatory compliance / data residency, 2) Cost/pricing, 3) Service availability, 4) Latency to end users" },
      { q: "What makes us-east-1 special?", a: "It was the first AWS region. New services launch here first. All billing information appears here. Has the most AZs (6)." },
      { q: "What is an AWS Local Zone?", a: "A data center located near densely populated areas (like LA) to provide single-digit millisecond latency for media, gaming, ML workloads." }
    ],
    quiz: [
      { q: "Which AWS infrastructure component is used by CloudFront to cache content near users?", options: ["Region", "Availability Zone", "Edge Location", "Local Zone"], answer: 2 },
      { q: "What is the minimum number of AZs in an AWS Region?", options: ["1", "2", "3", "4"], answer: 1 },
      { q: "A company must keep all data within Germany due to GDPR. Which factor drives their region choice?", options: ["Latency", "Pricing", "Regulatory compliance", "Service availability"], answer: 2 },
      { q: "Where does all AWS billing information appear?", options: ["us-west-2", "eu-west-1", "us-east-1", "ap-southeast-1"], answer: 2 },
      { q: "Wavelength Zones are designed for which use case?", options: ["Long-term archival storage", "Ultra-low latency on 5G networks", "Disaster recovery", "Big data analytics"], answer: 1 }
    ]
  },
  {
    id: 4, title: "Shared Responsibility Model", icon: "🤝", category: "Security",
    summary: "One of the most exam-critical topics. AWS and customers share security responsibilities. Key phrase: AWS is responsible FOR the cloud; customers are responsible IN the cloud.",
    keyPoints: [
      "AWS responsible FOR the cloud: hardware, data centers, physical security, networking, hypervisor, managed service software",
      "Customer responsible IN the cloud: OS patches, app security, IAM, data encryption, network config, firewall rules",
      "EC2 = IaaS → Customer patches the OS",
      "RDS = Managed service → AWS patches the database engine",
      "Lambda = Serverless → AWS manages almost everything; customer only responsible for code and data",
      "Shared controls: Patch management, configuration management, awareness & training",
      "Remember: 'IN the cloud' = data + configuration. 'OF the cloud' = physical + hardware + managed services"
    ],
    flashcards: [
      { q: "What is AWS responsible FOR in the Shared Responsibility Model?", a: "Security OF the cloud: physical infrastructure, hardware, networking, hypervisor, and managed service software (OS for RDS, Lambda runtime, etc.)" },
      { q: "What is the customer responsible for?", a: "Security IN the cloud: OS patching (for EC2), application security, IAM policies, data encryption, network/firewall configuration" },
      { q: "Who patches an EC2 instance's operating system?", a: "The CUSTOMER. EC2 is IaaS — you manage the OS and everything above it." },
      { q: "Who patches an RDS database engine?", a: "AWS. RDS is a managed service — AWS handles the underlying database engine patches." },
      { q: "Who is responsible for customer data stored in S3?", a: "The CUSTOMER is responsible for what data they store, access controls, and encryption settings on their data." },
      { q: "What does 'IN the cloud' vs 'OF the cloud' mean?", a: "'IN the cloud' = customer responsibility (data you store, config you make). 'OF the cloud' = AWS responsibility (physical/hardware/managed services)." }
    ],
    quiz: [
      { q: "A customer runs an EC2 instance. Who is responsible for patching the OS?", options: ["AWS", "The customer", "Both equally", "A third-party vendor"], answer: 1 },
      { q: "Who is responsible for the physical security of AWS data centers?", options: ["The customer", "AWS", "Both", "The cloud auditor"], answer: 1 },
      { q: "Which of the following is a CUSTOMER responsibility?", options: ["Hypervisor security", "Physical facility access", "IAM user permissions", "Network hardware maintenance"], answer: 2 },
      { q: "A company uses AWS Lambda. Who is responsible for patching the OS running the Lambda functions?", options: ["The customer", "AWS", "Both share equally", "The AWS Lambda team only"], answer: 1 },
      { q: "Who is responsible for encrypting data stored in an RDS database?", options: ["AWS only", "The customer only", "AWS handles encryption, customer handles key management", "The customer configures encryption; AWS stores the keys"], answer: 2 }
    ]
  },
  {
    id: 5, title: "IAM — Identity & Access Management", icon: "🔐", category: "Security",
    summary: "IAM is one of the most tested topics. Manages authentication and authorization for AWS. Global service — no region selection needed.",
    keyPoints: [
      "IAM is a GLOBAL service — not region-specific",
      "Root user: created when you sign up. Full unrestricted access. Protect with MFA. Never use for daily tasks",
      "IAM Users: individual identities with credentials (username/password or access keys)",
      "IAM Groups: collection of users — apply policies to groups, not individual users (best practice)",
      "IAM Roles: temporary credentials assumed by AWS services, applications, or users",
      "IAM Policies: JSON documents defining permissions (Effect: Allow/Deny, Action, Resource, Condition)",
      "Principle of Least Privilege (PLP): grant only minimum permissions needed",
      "MFA: Multi-Factor Authentication — strongly recommended for all accounts, required for root",
      "Access Keys: used for programmatic access via CLI/SDK. Never commit to code",
      "Root user ONLY tasks: change account settings, close account, change AWS support plan, create AWS Organization"
    ],
    flashcards: [
      { q: "What is an IAM Role?", a: "A set of permissions that can be ASSUMED by AWS services, applications, or users. Provides temporary credentials — no permanent access keys." },
      { q: "What is the Principle of Least Privilege?", a: "Grant users and services only the MINIMUM permissions they need to perform their tasks — nothing more." },
      { q: "What is the difference between IAM Users and IAM Roles?", a: "Users have permanent credentials (passwords/access keys). Roles provide temporary credentials and are assumed when needed." },
      { q: "What does an IAM Policy JSON contain?", a: "Effect (Allow/Deny), Action (which API calls), Resource (which AWS resources), and optional Condition." },
      { q: "What should you NEVER do with access keys?", a: "Never share them, never commit them to a code repository. Treat them like a password — they give full API access." },
      { q: "Which tasks REQUIRE the root user account?", a: "Change account settings/email, close account, change support plan, create AWS Organization, restore IAM admin permissions, enable IAM billing access." }
    ],
    quiz: [
      { q: "An EC2 instance needs to read from S3. What is the BEST way to grant this access?", options: ["Store AWS credentials in the instance", "Create an IAM User for the EC2 instance", "Attach an IAM Role to the EC2 instance", "Make the S3 bucket public"], answer: 2 },
      { q: "What IAM best practice applies immediately after creating a new AWS account?", options: ["Create 10 IAM users", "Enable MFA on the root account", "Launch an EC2 instance", "Create an S3 bucket"], answer: 1 },
      { q: "Which IAM entity should you use to apply shared permissions to multiple users?", options: ["IAM Role", "IAM Policy directly on each user", "IAM Group", "IAM Service Control Policy"], answer: 2 },
      { q: "Which of the following requires root account access?", options: ["Creating an EC2 instance", "Changing the AWS account email address", "Creating an IAM user", "Launching an RDS database"], answer: 1 },
      { q: "What is IAM's geographic scope?", options: ["Per-AZ", "Per-region", "Global (no region)", "Per-VPC"], answer: 2 }
    ]
  },
  {
    id: 6, title: "Compute Services — EC2 & Friends", icon: "💻", category: "Technology",
    summary: "EC2 is the backbone of AWS — virtual machines. Plus Lambda, ECS, EKS, Fargate, Lightsail, and Batch. Knowing when to use which is critical for the exam.",
    keyPoints: [
      "EC2 (Elastic Compute Cloud): virtual servers — full OS control, highly configurable",
      "AMI (Amazon Machine Image): pre-configured OS + software template used to launch EC2 instances",
      "EC2 Instance Families: General Purpose (T/M), Compute (C), Memory (R/X), Storage (I/D), Accelerated (P/G)",
      "AWS Lambda: serverless functions — runs code without managing servers, pay per invocation. Max 15 min timeout",
      "ECS (Elastic Container Service): AWS-native Docker container orchestration",
      "EKS (Elastic Kubernetes Service): managed Kubernetes — use when you need K8s",
      "Fargate: serverless containers — no EC2 management. Works with ECS and EKS",
      "ECR (Elastic Container Registry): Docker image repository",
      "Lightsail: simplified VPS for simple workloads (WordPress, small apps)",
      "AWS Batch: run batch computing jobs at scale, can use Spot instances",
      "Nitro System: AWS's custom hardware + hypervisor for EC2. Enables bare metal instances"
    ],
    flashcards: [
      { q: "What is an AMI?", a: "Amazon Machine Image — a template containing OS, application server, and applications used to launch EC2 instances. Regional service (AMI IDs differ per region)." },
      { q: "What is AWS Lambda's maximum execution timeout?", a: "15 minutes (900 seconds). Ideal for short-running event-driven tasks." },
      { q: "What is AWS Fargate?", a: "Serverless container compute engine for ECS and EKS. You don't manage EC2 instances — AWS handles the underlying server." },
      { q: "When would you use Lightsail vs EC2?", a: "Lightsail for simple, predictable workloads (blogs, small apps, beginners). EC2 for complex, scalable, production workloads with full control." },
      { q: "What is EC2 User Data?", a: "A bootstrap script that runs automatically when an EC2 instance FIRST starts. Used to install software, configure settings on launch." },
      { q: "What is the difference between ECS and EKS?", a: "ECS = AWS-native simpler container orchestration. EKS = managed Kubernetes, use when you need K8s compatibility or are migrating existing K8s workloads." }
    ],
    quiz: [
      { q: "Which service lets you run code without managing any servers at all?", options: ["EC2", "ECS on EC2", "Lambda", "Lightsail"], answer: 2 },
      { q: "Which service runs Docker containers without managing underlying EC2 instances?", options: ["EC2", "Lambda", "AWS Batch", "Fargate"], answer: 3 },
      { q: "A startup wants a simple pre-configured server for WordPress. Which is most appropriate?", options: ["EC2 with Auto Scaling", "Lambda", "Lightsail", "EKS"], answer: 2 },
      { q: "What is stored in Amazon ECR?", options: ["EC2 instance snapshots", "Docker container images", "EBS volume backups", "Lambda function code"], answer: 1 },
      { q: "Which EC2 instance family is optimized for memory-intensive workloads like in-memory databases?", options: ["T3 (General Purpose)", "C5 (Compute Optimized)", "R5 (Memory Optimized)", "I3 (Storage Optimized)"], answer: 2 }
    ]
  },
  {
    id: 7, title: "EC2 Pricing Models", icon: "💰", category: "Billing",
    summary: "Five EC2 pricing models. Choosing correctly can save up to 90%. This is heavily tested on the exam.",
    keyPoints: [
      "On-Demand: pay by hour/second, no commitment — most flexible, most expensive per hour",
      "Reserved Instances (RI): 1 or 3-year commitment — up to 72% discount. Best for steady-state workloads",
      "RI Classes: Standard (modify some attributes, sell on marketplace) vs Convertible (exchange for different RI, more flexible)",
      "RI Scope: Regional (no capacity reservation, instance size flexibility) vs Zonal (capacity reservation, specific AZ)",
      "Savings Plans: flexible $/hr commitment — Compute (66% off), EC2 Instance (72% off), SageMaker (64% off)",
      "Spot Instances: up to 90% discount on unused capacity — CAN BE INTERRUPTED with 2-min notice",
      "Dedicated Instances: single-tenant hardware, per-instance billing (+$2/region fee)",
      "Dedicated Hosts: full physical server, per-host billing. Required for BYOL (Bring Your Own License) like Windows Server/SQL Server",
      "Spot best for: batch processing, fault-tolerant workloads, flexible start/end times",
      "Dedicated Hosts needed for: strict server-bound licensing (Microsoft, Oracle)"
    ],
    flashcards: [
      { q: "Which pricing model offers the biggest discount but can be interrupted?", a: "Spot Instances — up to 90% discount but AWS can reclaim with 2-minute notice. If AWS terminates it, you're not charged for that partial hour." },
      { q: "When should you use Reserved Instances?", a: "For steady-state, predictable workloads where you can commit to 1 or 3 years. Up to 72% savings vs On-Demand." },
      { q: "What is the key difference between Dedicated Hosts and Dedicated Instances?", a: "Dedicated HOSTS give you visibility into sockets/cores/host ID (needed for BYOL licensing). Dedicated INSTANCES are single-tenant but you don't control the physical server." },
      { q: "What is a Savings Plan vs Reserved Instance?", a: "Savings Plans are simpler — you commit to a $/hr spend (e.g., $1/hr) rather than specific instance type. More flexible but similar savings." },
      { q: "What pricing model is best for short-term, spiky, unpredictable workloads?", a: "On-Demand — no commitment, pay by the second/hour, highest flexibility." }
    ],
    quiz: [
      { q: "A company runs a stable web app 24/7 for 3 years. Which pricing model provides the best long-term savings?", options: ["On-Demand", "Spot Instances", "Reserved Instances (3-year)", "Dedicated Host"], answer: 2 },
      { q: "Which pricing model is MOST suitable for batch jobs that can tolerate interruptions?", options: ["On-Demand", "Reserved Instances", "Spot Instances", "Savings Plans"], answer: 2 },
      { q: "Spot Instances can offer up to what percentage discount vs On-Demand?", options: ["30%", "50%", "72%", "90%"], answer: 3 },
      { q: "A company needs to run Microsoft SQL Server and must use their existing licenses (BYOL). Which pricing model is required?", options: ["Reserved Instances", "Spot Instances", "Dedicated Hosts", "On-Demand"], answer: 2 },
      { q: "Which Reserved Instance type allows you to exchange for a different instance family?", options: ["Standard RI", "Convertible RI", "Scheduled RI", "Zonal RI"], answer: 1 }
    ]
  },
  {
    id: 8, title: "Storage Services", icon: "🗄️", category: "Technology",
    summary: "AWS has three types of storage: Block (EBS), File (EFS), and Object (S3). Plus archival, hybrid, and physical migration options.",
    keyPoints: [
      "S3 (Simple Storage Service): object storage — unlimited capacity, 11 nines durability (99.999999999%), web-accessible",
      "S3 Storage Classes: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier, Glacier Deep Archive",
      "S3 Glacier: archival — retrieval in minutes to hours. Glacier Deep Archive: lowest cost, 12hr retrieval",
      "EBS (Elastic Block Store): block storage — attached to EC2 like a virtual hard drive. Single AZ",
      "EFS (Elastic File System): managed NFS file system — can be mounted by MULTIPLE EC2 instances simultaneously",
      "Storage Gateway: hybrid cloud storage connecting on-premises to AWS (File, Volume, Tape gateways)",
      "AWS Snow Family: physical devices for large data migrations. Snow Cone (8TB), Snowball Edge (80TB), Snowmobile (100PB)",
      "FSx: managed file systems — FSx for Windows (SMB) and FSx for Lustre (Linux HPC)",
      "AWS Backup: centralized backup service for EC2, EBS, RDS, DynamoDB, EFS, Storage Gateway"
    ],
    flashcards: [
      { q: "What is Amazon S3?", a: "Simple Storage Service — object storage with 11 nines of durability (99.999999999%), unlimited capacity, accessible via HTTPS." },
      { q: "What is the difference between S3 and EBS?", a: "S3 = object storage (files, images, backups, accessible via URL). EBS = block storage (acts like a hard disk, attached to one EC2 instance)." },
      { q: "What is Amazon EFS?", a: "Elastic File System — managed NFS file storage that can be mounted by MULTIPLE EC2 instances simultaneously. Scales automatically." },
      { q: "When would you use S3 Glacier?", a: "For long-term archival storage at very low cost where infrequent access is acceptable. Retrieval takes minutes to hours." },
      { q: "What is the AWS Snow Family used for?", a: "Physical devices to migrate LARGE amounts of data to/from AWS when internet transfer is too slow or costly. Snow Cone (8TB) → Snowball Edge (80TB) → Snowmobile (100PB)." },
      { q: "What is S3 One Zone-IA?", a: "Stores data in a SINGLE AZ (vs 3 for Standard). Cheaper but less resilient — data can be lost if AZ fails. Good for re-creatable data." }
    ],
    quiz: [
      { q: "What is the durability of Amazon S3?", options: ["99.9%", "99.99%", "99.999%", "99.999999999%"], answer: 3 },
      { q: "A company wants to store infrequently accessed archives at the absolute lowest cost. Which is best?", options: ["S3 Standard", "EBS", "S3 Glacier Deep Archive", "EFS"], answer: 2 },
      { q: "Which storage service attaches to an EC2 instance like a virtual hard drive?", options: ["S3", "EFS", "EBS", "Storage Gateway"], answer: 2 },
      { q: "Which EFS service allows multiple EC2 instances to share the same file system?", options: ["EBS", "S3", "EFS", "Instance Store"], answer: 2 },
      { q: "A company needs to migrate 500TB of data to AWS from their data center. Internet upload would take months. What should they use?", options: ["AWS Direct Connect", "S3 Transfer Acceleration", "Snowball Edge", "Storage Gateway"], answer: 2 }
    ]
  },
  {
    id: 9, title: "Database Services", icon: "🗃️", category: "Technology",
    summary: "AWS has relational, NoSQL, data warehouse, cache, and specialty databases. Choosing the right type is a common exam topic.",
    keyPoints: [
      "RDS: managed relational DB — MySQL, PostgreSQL, Oracle, SQL Server, MariaDB. Multi-AZ for HA",
      "Aurora: AWS-native — 5x faster than MySQL, 3x faster than PostgreSQL. Auto-scales storage up to 128TB",
      "Aurora Serverless: on-demand auto-scaling Aurora. Cold starts trade-off vs cost savings",
      "DynamoDB: fully managed NoSQL — millisecond latency, serverless, key-value + document",
      "DynamoDB: Amazon migrated 7,500 Oracle databases (75PB) to DynamoDB in 2019. 60% cost reduction, 40% latency reduction",
      "ElastiCache: in-memory caching — Redis or Memcached. Used to reduce database load",
      "Redshift: petabyte-scale data warehouse for OLAP analytics. Column-oriented. Uses SPICE engine",
      "DocumentDB: MongoDB-compatible document database",
      "Neptune: managed graph database for connected data (fraud detection, social networks)",
      "DMS (Database Migration Service): migrate on-premises or cross-cloud databases to AWS"
    ],
    flashcards: [
      { q: "What is Amazon RDS?", a: "Relational Database Service — managed relational databases. Supports MySQL, PostgreSQL, Oracle, SQL Server, MariaDB. AWS handles OS patching." },
      { q: "What makes Amazon Aurora different from standard RDS?", a: "Aurora is AWS-native, 5x faster than MySQL / 3x faster than PostgreSQL, auto-scales storage to 128TB, and offers Serverless option." },
      { q: "What is Amazon DynamoDB?", a: "Fully managed serverless NoSQL database with single-digit millisecond latency. Scales automatically to billions of records." },
      { q: "When would you use Amazon Redshift?", a: "For data warehousing and business analytics — running SQL queries across petabytes of structured data (OLAP). Not for transactional workloads (OLTP)." },
      { q: "What is ElastiCache used for?", a: "In-memory caching layer (Redis or Memcached) to reduce database load and improve application performance. Common in front of RDS." },
      { q: "What is DMS?", a: "Database Migration Service — migrates databases from on-premises or other clouds to AWS. Supports SQL-to-SQL and SQL-to-NoSQL migrations." }
    ],
    quiz: [
      { q: "Which AWS database service is best for a serverless NoSQL key-value workload?", options: ["RDS", "Aurora", "DynamoDB", "Redshift"], answer: 2 },
      { q: "A company runs SQL analytics on petabytes of sales data. Which service is best?", options: ["RDS MySQL", "DynamoDB", "ElastiCache", "Redshift"], answer: 3 },
      { q: "Which service provides in-memory caching to reduce database load?", options: ["DynamoDB", "ElastiCache", "Aurora", "DocumentDB"], answer: 1 },
      { q: "An app needs a database compatible with MongoDB. Which AWS service should they use?", options: ["DynamoDB", "RDS", "DocumentDB", "Neptune"], answer: 2 },
      { q: "What type of analytics is Redshift designed for?", options: ["OLTP (transactional)", "OLAP (analytical)", "Real-time streaming", "Graph queries"], answer: 1 }
    ]
  },
  {
    id: 10, title: "Networking & VPC", icon: "🌐", category: "Technology",
    summary: "Virtual Private Cloud (VPC) is your isolated private network in AWS. Understanding VPCs, subnets, security groups, NACLs, and connectivity options is essential.",
    keyPoints: [
      "VPC: Virtual Private Cloud — logically isolated section of AWS network. You define IP ranges using CIDR",
      "Subnets: subdivide VPC. Public subnet = can reach internet. Private subnet = cannot reach internet directly",
      "Internet Gateway (IGW): allows resources in public subnets to reach the internet",
      "NAT Gateway: allows private subnet resources to initiate OUTBOUND internet connections (not inbound)",
      "Security Groups: STATEFUL firewall at the INSTANCE level. Only ALLOW rules. Return traffic automatically allowed",
      "NACLs (Network ACLs): STATELESS firewall at the SUBNET level. Both ALLOW and DENY rules. Must specify inbound AND outbound",
      "Key difference: Security Groups can't DENY specific IPs; NACLs CAN deny specific IPs",
      "VPC Peering: connect two VPCs privately (same or different accounts/regions)",
      "Direct Connect: dedicated physical fiber connection from your data center to AWS. Private but NOT encrypted",
      "AWS VPN (Site-to-Site): encrypted secure tunnel over internet from on-premises to VPC",
      "CloudFront: CDN that uses Edge Locations to cache content globally",
      "Route 53: AWS's managed DNS service"
    ],
    flashcards: [
      { q: "What is a VPC?", a: "Virtual Private Cloud — your logically isolated private network in AWS. You define IP ranges, subnets, route tables, and network gateways." },
      { q: "Security Groups vs NACLs — what's the key difference?", a: "Security Groups: STATEFUL, instance-level, ALLOW rules only. NACLs: STATELESS, subnet-level, both ALLOW and DENY rules." },
      { q: "Why would you use a NACL instead of a Security Group?", a: "To DENY a specific IP address or range. Security Groups can only allow — you can't explicitly deny one IP. NACLs can deny." },
      { q: "What does AWS Direct Connect provide?", a: "A dedicated private physical fiber connection from your data center to AWS. Faster and more consistent than internet — but NOT encrypted by default." },
      { q: "What is the difference between a NAT Gateway and an Internet Gateway?", a: "IGW: lets public subnet resources reach internet (bidirectional). NAT Gateway: lets private subnet resources reach internet outbound only (no inbound connections)." },
      { q: "What is AWS VPN used for?", a: "Creating a secure encrypted tunnel over the public internet connecting on-premises networks or devices to AWS VPC." }
    ],
    quiz: [
      { q: "Which component allows EC2 instances in a public subnet to communicate with the internet?", options: ["NAT Gateway", "VPC Peering", "Internet Gateway", "Direct Connect"], answer: 2 },
      { q: "Security Groups operate at which level?", options: ["Subnet level (stateless)", "Instance level (stateful)", "VPC level (stateful)", "Region level (stateless)"], answer: 1 },
      { q: "A company needs a dedicated private connection from their data center to AWS with high bandwidth. Which service?", options: ["AWS VPN", "Direct Connect", "VPC Peering", "Transit Gateway"], answer: 1 },
      { q: "You need to block a specific IP address from reaching your subnet. Which service do you use?", options: ["Security Group", "NACL", "Internet Gateway", "NAT Gateway"], answer: 1 },
      { q: "A private subnet EC2 instance needs to download OS updates from the internet. What allows this?", options: ["Internet Gateway", "VPC Peering", "NAT Gateway", "Direct Connect"], answer: 2 }
    ]
  },
  {
    id: 11, title: "Application Integration Services", icon: "🔗", category: "Technology",
    summary: "Services that help decouple and integrate applications. Decoupling is a key architectural pattern. SQS, SNS, EventBridge, Step Functions, and API Gateway are all tested.",
    keyPoints: [
      "SQS (Simple Queue Service): message queue — PULL-based. One consumer per message. Retains up to 14 days",
      "SNS (Simple Notification Service): pub/sub — PUSH-based. One message → many subscribers (fan-out)",
      "SNS can push to: Lambda, SQS, HTTP/HTTPS, Email, SMS, mobile push",
      "SQS vs SNS: SQS = one consumer processes each message. SNS = one message delivered to ALL subscribers simultaneously",
      "EventBridge (formerly CloudWatch Events): serverless event bus. Connects AWS services + SaaS apps",
      "Step Functions: coordinate multi-step serverless workflows as visual state machines",
      "API Gateway: create, manage, and secure REST and WebSocket APIs. Acts as front door for backends",
      "Amazon MQ: managed Apache ActiveMQ / RabbitMQ for existing message broker migrations",
      "Kinesis: real-time streaming data. Kinesis Data Streams vs Firehose (serverless, simpler) vs Analytics"
    ],
    flashcards: [
      { q: "What is the key difference between SQS and SNS?", a: "SQS = queue (PULL-based) — one consumer processes each message. SNS = pub/sub (PUSH-based) — one message delivered to ALL subscribers simultaneously." },
      { q: "What is Amazon EventBridge?", a: "A serverless event bus that connects AWS services, SaaS apps, and custom apps using events. Formerly called CloudWatch Events." },
      { q: "What is AWS Step Functions?", a: "A service for orchestrating multi-step serverless workflows as visual state machines — coordinate Lambda functions, ECS tasks, and more." },
      { q: "What is Amazon API Gateway?", a: "A fully managed service to create, publish, and secure REST/WebSocket APIs. Acts as the front door for backend services (Lambda, EC2, RDS)." },
      { q: "When would you use Amazon MQ vs SQS/SNS?", a: "Amazon MQ: when migrating existing apps that use Apache ActiveMQ or RabbitMQ message broker protocols. SQS/SNS: for new cloud-native applications." }
    ],
    quiz: [
      { q: "A payment service needs to notify inventory, email, AND analytics services simultaneously. Which is best?", options: ["SQS", "SNS", "Step Functions", "API Gateway"], answer: 1 },
      { q: "A background job processor needs guaranteed delivery and one-consumer-per-message. Which service?", options: ["SNS", "EventBridge", "SQS", "Kinesis"], answer: 2 },
      { q: "Which service acts as the front door for REST APIs?", options: ["SQS", "SNS", "API Gateway", "EventBridge"], answer: 2 },
      { q: "Which service is PULL-based (consumers poll for messages)?", options: ["SNS", "SQS", "EventBridge", "Step Functions"], answer: 1 }
    ]
  },
  {
    id: 12, title: "Monitoring & Logging", icon: "📊", category: "Technology",
    summary: "AWS observability stack: CloudWatch, CloudTrail, X-Ray, and VPC Flow Logs. These are heavily tested — especially knowing which service does what.",
    keyPoints: [
      "CloudWatch: metrics, logs, alarms, dashboards, and events for AWS resources",
      "CloudWatch Logs: centralized log storage. Log Streams (per instance/service) within Log Groups",
      "CloudWatch Alarms: trigger notifications or auto-scaling actions based on metric thresholds",
      "CloudWatch Log Insights: query language to analyze log data (more powerful than simple filtering)",
      "CloudTrail: records ALL API calls made in your AWS account — WHO did WHAT, WHEN, FROM WHERE",
      "CloudTrail default: stores last 90 days via Event History. Create a Trail for longer retention (stores to S3)",
      "CloudTrail is for AUDITING. CloudWatch is for PERFORMANCE monitoring",
      "X-Ray: distributed tracing for debugging microservices and Lambda functions",
      "VPC Flow Logs: captures IP traffic information to/from network interfaces in your VPC"
    ],
    flashcards: [
      { q: "What is the key difference between CloudWatch and CloudTrail?", a: "CloudWatch: monitors PERFORMANCE (metrics, logs, alarms). CloudTrail: records API calls (who did what, when) for AUDITING and compliance." },
      { q: "A security team needs to know who deleted an S3 bucket last week. Which service?", a: "CloudTrail — it records all API calls including who made them, when, and from what IP." },
      { q: "What is AWS X-Ray used for?", a: "Distributed tracing — traces requests across microservices and Lambda to debug performance issues and failures." },
      { q: "How long does CloudTrail Event History retain data by default?", a: "90 days. To retain longer, create a Trail that stores logs to an S3 bucket." },
      { q: "What do VPC Flow Logs capture?", a: "IP traffic information (source/dest IP, port, protocol, bytes, accept/reject) for network interfaces in your VPC." }
    ],
    quiz: [
      { q: "Which service would you use to set an alarm when CPU exceeds 80%?", options: ["CloudTrail", "X-Ray", "CloudWatch", "Config"], answer: 2 },
      { q: "A developer deletes a DynamoDB table accidentally. Which service identifies WHO deleted it?", options: ["CloudWatch", "CloudTrail", "X-Ray", "VPC Flow Logs"], answer: 1 },
      { q: "Which service helps debug slow responses across a chain of Lambda functions and microservices?", options: ["CloudWatch Logs", "CloudTrail", "AWS X-Ray", "VPC Flow Logs"], answer: 2 },
      { q: "CloudTrail Event History retains logs for how long by default?", options: ["7 days", "30 days", "90 days", "1 year"], answer: 2 }
    ]
  },
  {
    id: 13, title: "Well-Architected Framework", icon: "🏛️", category: "Foundation",
    summary: "The AWS Well-Architected Framework defines 6 pillars of best-practice cloud architecture. This is guaranteed to appear on the exam.",
    keyPoints: [
      "6 Pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability",
      "Operational Excellence: run/monitor systems, improve processes. IaC, small reversible changes, learn from failure",
      "Security: identity as primary perimeter, enable traceability, defense in depth, automate security",
      "Reliability: auto-recover from failure, test recovery procedures, scale horizontally, manage change via automation",
      "Performance Efficiency: use resources efficiently, go global in minutes, use serverless, experiment often",
      "Cost Optimization: cloud financial management, consumption model (pay what you use), measure efficiency",
      "Sustainability: minimize environmental impact (6th pillar, added 2021)",
      "AWS Well-Architected Tool: free self-assessment tool in the console to review workloads against the framework",
      "AWS Architecture Center: reference architectures and best practices at aws.amazon.com/architecture"
    ],
    flashcards: [
      { q: "What are the 6 pillars of the AWS Well-Architected Framework?", a: "1. Operational Excellence, 2. Security, 3. Reliability, 4. Performance Efficiency, 5. Cost Optimization, 6. Sustainability" },
      { q: "Which pillar focuses on recovering from failure?", a: "Reliability — includes automated failure recovery, testing recovery procedures, and horizontal scaling." },
      { q: "Which pillar added in 2021 addresses environmental impact?", a: "Sustainability — focuses on minimizing the environmental impact of cloud workloads." },
      { q: "What is the AWS Well-Architected Tool?", a: "A FREE self-assessment tool in the AWS console that reviews your workload against Well-Architected best practices and generates a report." },
      { q: "Which pillar emphasizes IaC, small reversible changes, and learning from failure?", a: "Operational Excellence — run and monitor systems and continually improve processes." }
    ],
    quiz: [
      { q: "A company wants to automatically recover from infrastructure failures. Which pillar does this fall under?", options: ["Operational Excellence", "Security", "Reliability", "Performance Efficiency"], answer: 2 },
      { q: "Using right-sized instances and turning off unused resources falls under which pillar?", options: ["Security", "Cost Optimization", "Operational Excellence", "Reliability"], answer: 1 },
      { q: "How many pillars does the AWS Well-Architected Framework have?", options: ["4", "5", "6", "7"], answer: 2 },
      { q: "Which pillar was added in 2021?", options: ["Security", "Cost Optimization", "Reliability", "Sustainability"], answer: 3 }
    ]
  },
  {
    id: 14, title: "Billing, Pricing & Support", icon: "💳", category: "Billing",
    summary: "AWS pricing models, cost management tools, and support plans. The Billing domain is 12% of the exam.",
    keyPoints: [
      "Pay-as-you-go: only pay for what you use. No upfront costs (unless you choose to commit)",
      "AWS Free Tier: 12-month free (e.g., 750hrs EC2 t2.micro/month), Always Free (e.g., Lambda 1M requests/month), Short-term trials",
      "AWS Budgets: set spending/usage alerts. First 2 budgets are FREE. ~$0.02/day per budget after that",
      "AWS Cost Explorer: visualize and analyze cost/usage over time. Forecasting included",
      "AWS Cost & Usage Report: most detailed billing data, saved to S3, can query with Athena",
      "Consolidated Billing (AWS Organizations): pay for all accounts with one bill. Volume discounts shared across accounts",
      "Support Plans: Basic (free, billing only), Developer ($29/mo+), Business ($100/mo+), Enterprise ($15,000/mo+)",
      "TAM (Technical Account Manager): only available on Enterprise support plan",
      "Business support: phone + chat support, all Trusted Advisor checks, 4-hour response for production issues",
      "AWS Trusted Advisor: checks for cost savings, performance, security, fault tolerance, service limits. 7 free checks; all checks with Business/Enterprise support"
    ],
    flashcards: [
      { q: "What are the 3 types of AWS Free Tier offers?", a: "1) 12-month free (new accounts, e.g., 750hrs EC2/month), 2) Always Free (forever, e.g., Lambda 1M requests/month), 3) Short-term trials (e.g., 30-day trial)" },
      { q: "What support plan includes a Technical Account Manager (TAM)?", a: "Enterprise support plan only ($15,000/month minimum)." },
      { q: "What does AWS Consolidated Billing provide?", a: "A single bill for all AWS Organization accounts. Volume discounts are shared across all accounts. No extra charge for this feature." },
      { q: "What is the difference between AWS Budgets and Cost Explorer?", a: "Budgets: set alerts when you EXCEED or approach a spending threshold. Cost Explorer: visualize and ANALYZE past and forecasted costs with detailed charts." },
      { q: "How many free Trusted Advisor checks do you get on Basic/Developer support?", a: "7 checks (mostly security-focused: MFA on root, S3 bucket permissions, security group ports, IAM use, etc.)." },
      { q: "What support level gives you phone AND chat support?", a: "Business support and above ($100/month minimum)." }
    ],
    quiz: [
      { q: "Which AWS tool helps you set an alert when your monthly bill exceeds $500?", options: ["Cost Explorer", "AWS Budgets", "Trusted Advisor", "Cost & Usage Report"], answer: 1 },
      { q: "A company with multiple AWS accounts wants one consolidated bill. Which feature enables this?", options: ["AWS Config", "AWS Organizations Consolidated Billing", "AWS Cost Explorer", "AWS Budgets"], answer: 1 },
      { q: "Which support plan is required to get a Technical Account Manager (TAM)?", options: ["Basic", "Developer", "Business", "Enterprise"], answer: 3 },
      { q: "The AWS Free Tier for EC2 t2.micro lasts for how long?", options: ["3 months", "6 months", "12 months", "Forever"], answer: 2 },
      { q: "Which tool provides the MOST detailed billing data and outputs to S3?", options: ["AWS Budgets", "Cost Explorer", "AWS Cost & Usage Report", "Trusted Advisor"], answer: 2 }
    ]
  },
  {
    id: 15, title: "Security Services", icon: "🛡️", category: "Security",
    summary: "AWS security services: Shield, WAF, Inspector, GuardDuty, Macie, KMS, CloudHSM, Secrets Manager, and more.",
    keyPoints: [
      "AWS Shield Standard: FREE DDoS protection automatically enabled for all AWS customers via CloudFront/Route 53",
      "AWS Shield Advanced: $3,000/year. Enhanced DDoS protection, Layer 7 with WAF, DDoS cost protection, 24/7 DDoS response team",
      "AWS WAF (Web Application Firewall): filter HTTP/HTTPS requests. Protects against OWASP Top 10. Attaches to CloudFront or ALB",
      "Amazon GuardDuty: IDS/IPS — uses ML to analyze CloudTrail, VPC Flow Logs, DNS logs for malicious activity",
      "Amazon Inspector: security vulnerability scanning for EC2 instances. Runs against CIS benchmarks",
      "Amazon Macie: uses ML to discover and protect sensitive data (PII) in S3",
      "AWS KMS (Key Management Service): managed HSM for encryption keys. Multi-tenant. FIPS 140-2 Level 2. $1/key/month",
      "AWS CloudHSM: dedicated single-tenant hardware HSM. FIPS 140-2 Level 3. Required for strict compliance",
      "AWS Secrets Manager: store, rotate, and retrieve secrets (DB passwords, API keys). Auto-rotation feature",
      "AWS Certificate Manager (ACM): provision and manage SSL/TLS certificates for HTTPS"
    ],
    flashcards: [
      { q: "What is the difference between AWS Shield Standard and Advanced?", a: "Standard: FREE, basic DDoS protection for all customers. Advanced: $3,000/year, enhanced protection, Layer 7 with WAF, 24/7 DDoS response team, cost protection." },
      { q: "What is AWS WAF?", a: "Web Application Firewall — filters HTTP/HTTPS requests to protect against OWASP Top 10 attacks (SQL injection, XSS, etc.). Attaches to CloudFront or ALB." },
      { q: "What is Amazon GuardDuty?", a: "A threat detection service (IDS/IPS) using ML to analyze CloudTrail, VPC Flow Logs, and DNS logs for malicious activity. No agents required." },
      { q: "What is the difference between KMS and CloudHSM?", a: "KMS: multi-tenant managed HSM, FIPS 140-2 Level 2, easy to use, $1/key. CloudHSM: dedicated single-tenant hardware, FIPS 140-2 Level 3, for strict enterprise compliance." },
      { q: "What is Amazon Macie?", a: "Uses ML to automatically discover, classify, and protect sensitive data (PII, credentials) stored in S3." }
    ],
    quiz: [
      { q: "Which service automatically protects ALL AWS customers from DDoS attacks for FREE?", options: ["AWS Shield Advanced", "AWS WAF", "AWS Shield Standard", "Amazon GuardDuty"], answer: 2 },
      { q: "Which service would you use to protect your web application from SQL injection attacks?", options: ["AWS Shield", "AWS WAF", "Amazon Inspector", "GuardDuty"], answer: 1 },
      { q: "A security team wants to detect unusual API activity in their AWS account. Which service?", options: ["AWS Inspector", "AWS WAF", "Amazon GuardDuty", "AWS Config"], answer: 2 },
      { q: "Which KMS service provides FIPS 140-2 Level 3 compliance on dedicated hardware?", options: ["AWS KMS", "AWS CloudHSM", "AWS Secrets Manager", "AWS Certificate Manager"], answer: 1 },
      { q: "Which service automatically rotates database passwords and API keys?", options: ["AWS KMS", "AWS CloudHSM", "AWS Secrets Manager", "AWS Certificate Manager"], answer: 2 }
    ]
  },
  {
    id: 16, title: "Governance & Compliance", icon: "📋", category: "Foundation",
    summary: "AWS Organizations, Control Tower, Config, Trusted Advisor, and compliance tools. Critical for multi-account management and governance.",
    keyPoints: [
      "AWS Organizations: manage multiple AWS accounts centrally. Consolidated billing + Service Control Policies (SCPs)",
      "SCPs (Service Control Policies): restrict what actions accounts in an org can perform. Apply to entire OU or account",
      "SCPs don't grant permissions — they restrict the MAXIMUM permissions available",
      "AWS Control Tower: landing zone for multi-account setup. Provides guardrails (SCPs + Config rules)",
      "AWS Config: records configuration changes to AWS resources and evaluates against compliance rules",
      "AWS Config ≠ App Config. Config = compliance/governance. App Config = application configuration variables",
      "AWS Trusted Advisor: real-time recommendations across cost, performance, security, fault tolerance, service limits",
      "7 free Trusted Advisor checks: MFA on root, S3 bucket permissions, security group ports, etc.",
      "AWS Artifact: self-service portal for downloading AWS compliance reports (SOC, PCI, ISO, etc.)",
      "AWS License Manager: manage BYOL software licenses (Microsoft, Oracle, SAP)"
    ],
    flashcards: [
      { q: "What are Service Control Policies (SCPs)?", a: "Policies in AWS Organizations that define the MAXIMUM permissions available to accounts/OUs — they DON'T grant permissions, they restrict them." },
      { q: "What is AWS Config?", a: "A compliance-as-code service that records AWS resource configuration changes over time and evaluates them against compliance rules. Alerts or auto-remediates non-compliance." },
      { q: "What is AWS Control Tower?", a: "A service to quickly set up and govern a secure multi-account AWS environment using a landing zone with pre-configured guardrails." },
      { q: "What is AWS Artifact?", a: "A self-service portal for downloading AWS compliance reports (SOC 1/2/3, PCI DSS, ISO, FedRAMP, etc.) to prove AWS meets regulatory requirements." },
      { q: "Config vs App Config — what's the difference?", a: "AWS Config = governance/compliance monitoring (are resources configured correctly?). App Config = deployment of application configuration variables to your apps." }
    ],
    quiz: [
      { q: "A company wants to prevent any account from disabling CloudTrail org-wide. Which service?", options: ["IAM Policies", "Service Control Policies (SCPs)", "AWS Config", "Trusted Advisor"], answer: 1 },
      { q: "Which service provides real-time guidance on cost savings and security best practices?", options: ["AWS Config", "AWS Organizations", "AWS Trusted Advisor", "AWS Control Tower"], answer: 2 },
      { q: "A compliance team needs to download AWS's SOC 2 audit report. Which service?", options: ["AWS Inspector", "AWS Config", "AWS Artifact", "AWS Audit Manager"], answer: 2 },
      { q: "AWS Config evaluates resources against compliance rules that are powered by which service?", options: ["Lambda", "CloudTrail", "IAM", "CloudWatch"], answer: 0 }
    ]
  },
  {
    id: 17, title: "Migration & TCO", icon: "🚚", category: "Billing",
    summary: "Cloud migration strategies, TCO analysis, and AWS migration services. Understanding CapEx vs OpEx and migration tools is exam material.",
    keyPoints: [
      "TCO (Total Cost of Ownership): estimates ALL costs (hardware, IT staff, facilities, maintenance) for on-prem vs cloud",
      "CapEx vs OpEx: on-prem = capital expenditure (upfront). Cloud = operational expenditure (pay-as-you-go)",
      "AWS Pricing Calculator (calculator.aws): estimate AWS costs before migrating",
      "Migration Evaluator (formerly TSO Logic): collects on-premises data to create accurate TCO comparison",
      "6 R's of Migration: Rehost (lift-and-shift), Replatform, Repurchase, Refactor, Retire, Retain",
      "VM Import/Export: import VMware, HyperV, Azure VMs as EC2 AMIs",
      "DMS (Database Migration Service): migrate on-premises DBs to AWS. Schema Conversion Tool for heterogeneous migrations",
      "AWS CAF (Cloud Adoption Framework): white paper with 6 perspectives: Business, People, Governance, Platform, Security, Operations",
      "Cloud adoption does NOT make IT personnel redundant — transitions roles to cloud-focused work or revenue generation"
    ],
    flashcards: [
      { q: "What is TCO in cloud context?", a: "Total Cost of Ownership — a financial analysis comparing ALL costs of on-premises vs cloud, including hidden costs like IT staff, facilities, and maintenance." },
      { q: "What is the AWS Pricing Calculator?", a: "A free tool at calculator.aws to estimate monthly AWS costs for specific services before committing. Export as CSV. No account required." },
      { q: "What are the 6 R's of cloud migration?", a: "Rehost (lift-and-shift), Replatform (lift-tinker-shift), Repurchase (move to SaaS), Refactor (re-architect), Retire (sunset), Retain (keep on-prem)" },
      { q: "What is DMS?", a: "Database Migration Service — migrates on-premises or other cloud databases to AWS. Schema Conversion Tool handles heterogeneous migrations (e.g., Oracle to PostgreSQL)." },
      { q: "What is the AWS CAF?", a: "Cloud Adoption Framework — a white paper with 6 perspectives (Business, People, Governance, Platform, Security, Operations) to guide migration planning." }
    ],
    quiz: [
      { q: "A company wants to estimate AWS costs for their planned migration. Which tool should they use?", options: ["AWS Budgets", "AWS Pricing Calculator", "Cost Explorer", "Trusted Advisor"], answer: 1 },
      { q: "Moving an application to AWS without making any changes is known as:", options: ["Replatform", "Refactor", "Rehost (Lift-and-Shift)", "Repurchase"], answer: 2 },
      { q: "Which service helps migrate an on-premises Oracle database to AWS PostgreSQL?", options: ["VM Import/Export", "DMS + Schema Conversion Tool", "AWS Snowball", "Storage Gateway"], answer: 1 },
      { q: "Which AWS white paper provides guidance on people, processes, and technology for cloud migration?", options: ["Well-Architected Framework", "Cloud Adoption Framework (CAF)", "TCO Analysis Guide", "AWS Security Whitepaper"], answer: 1 }
    ]
  },
  {
    id: 18, title: "AI, ML & Advanced Services", icon: "🤖", category: "Technology",
    summary: "AWS AI/ML services, big data analytics, and serverless. SageMaker is the flagship ML service. Many AI services require no ML expertise.",
    keyPoints: [
      "SageMaker: build, train, and deploy ML models. Fully managed. Supports TensorFlow, PyTorch, MXNet",
      "Amazon Rekognition: image and video analysis (face detection, object labeling, inappropriate content)",
      "Amazon Comprehend: NLP — sentiment analysis, entity extraction from text",
      "Amazon Polly: text-to-speech conversion",
      "Amazon Transcribe: speech-to-text",
      "Amazon Translate: neural language translation",
      "Amazon Lex: build conversational chatbots (powers Alexa)",
      "Amazon Bedrock: managed LLM service (generative AI). Use foundation models via API",
      "Amazon Kinesis: real-time streaming data collection and analytics",
      "Amazon Athena: serverless SQL queries against S3 data. Pay per query. Based on Apache Presto",
      "Amazon EMR: managed Hadoop/Spark for big data processing",
      "Amazon Redshift: petabyte data warehouse (OLAP). Not for OLTP",
      "Amazon QuickSight: business intelligence dashboards (like Tableau/PowerBI)"
    ],
    flashcards: [
      { q: "What is Amazon SageMaker?", a: "Fully managed ML platform to build, train, and deploy ML models at scale. Supports TensorFlow, PyTorch, MXNet." },
      { q: "What is Amazon Rekognition?", a: "AI service for image and video analysis — detects objects, scenes, faces, celebrities, inappropriate content. No ML expertise required." },
      { q: "What is Amazon Athena?", a: "Serverless interactive query service that runs SQL directly on S3 data (CSV, JSON, Parquet). Pay per query. No servers to manage." },
      { q: "What is Amazon Bedrock?", a: "A managed service to access large language models (LLMs) for generative AI applications via API. No ML infrastructure needed." },
      { q: "What is the difference between Kinesis and SQS?", a: "Kinesis: REAL-TIME streaming, multiple consumers can replay data, keeps data for days. SQS: message queue, one consumer per message, messages deleted after processing." },
      { q: "What is Amazon QuickSight?", a: "Business intelligence (BI) dashboard service. Create visualizations from various data sources. Uses SPICE in-memory engine for fast queries." }
    ],
    quiz: [
      { q: "A company wants facial recognition in their app without building ML models. Which service?", options: ["SageMaker", "Rekognition", "Comprehend", "Polly"], answer: 1 },
      { q: "Which service allows running SQL queries directly on data stored in S3?", options: ["RDS", "Redshift", "Athena", "Glue"], answer: 2 },
      { q: "Which service would you use to add real-time language translation to a chat application?", options: ["Comprehend", "Transcribe", "Translate", "Lex"], answer: 2 },
      { q: "Which service converts audio/speech to text?", options: ["Polly", "Lex", "Transcribe", "Comprehend"], answer: 2 },
      { q: "Amazon Kinesis is best suited for which use case?", options: ["Batch processing overnight jobs", "Real-time streaming data analytics", "Relational database queries", "Serverless function execution"], answer: 1 }
    ]
  }
];

const CATEGORIES = ["All", "Foundation", "Security", "Technology", "Billing"];

function ModuleCard({ mod, isComplete, onOpen, getCategoryColor }) {
  const [hovered, setHovered] = useState(false);
  const cardStyle = {
    background: "linear-gradient(135deg, #111827, #1a2235)",
    border: `1px solid ${isComplete ? "#10b98133" : hovered ? "#f59e0b" : "#1e3a5f"}`,
    borderRadius: 16, padding: "20px", cursor: "pointer",
    transition: "all 0.25s ease", position: "relative", overflow: "hidden",
    transform: hovered ? "translateY(-2px)" : "none",
    boxShadow: hovered ? "0 8px 24px rgba(245,158,11,0.15)" : "none"
  };
  return (
    <div style={cardStyle} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => onOpen(mod)}>
      {isComplete && <div style={{ position: "absolute", top: 12, right: 12, background: "#10b981", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white" }}>✓</div>}
      <div style={{ fontSize: 28, marginBottom: 10 }}>{mod.icon}</div>
      <div style={{ display: "inline-block", padding: "2px 10px", borderRadius: 10, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10, background: `${getCategoryColor(mod.category)}22`, color: getCategoryColor(mod.category) }}>{mod.category}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#f8fafc", marginBottom: 6, lineHeight: 1.3 }}>{mod.title}</div>
      <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{mod.summary}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: "1px solid #1e3a5f" }}>
        <span style={{ fontSize: 11, color: "#475569" }}>🃏 {mod.flashcards.length} cards · ✏️ {mod.quiz.length} questions</span>
        <span style={{ fontSize: 16, color: hovered ? "#f59e0b" : "#475569" }}>→</span>
      </div>
    </div>
  );
}

export default function AWSStudyApp() {
  const [view, setView] = useState("dashboard");
  const [activeModule, setActiveModule] = useState(null);
  const [moduleView, setModuleView] = useState("lesson");
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [completedModules, setCompletedModules] = useState(() => {
      try {
        const saved = localStorage.getItem("aws-ccp-progress");
        return saved ? JSON.parse(saved) : {};
      } catch { return {}; }
    });
    
    useEffect(() => {
      localStorage.setItem("aws-ccp-progress", JSON.stringify(completedModules));
    }, [completedModules]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredModules = MODULES.filter(m => {
    const matchesCategory = filterCategory === "All" || m.category === filterCategory;
    const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.keyPoints.some(kp => kp.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalCompleted = Object.keys(completedModules).length;
  const progressPct = Math.round((totalCompleted / MODULES.length) * 100);

  const openModule = (mod) => {
    setActiveModule(mod);
    setModuleView("lesson");
    setFlashcardIndex(0);
    setFlashcardFlipped(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setView("module");
  };

  const markComplete = (modId) => {
    setCompletedModules(prev => ({ ...prev, [modId]: true }));
  };

  const calcQuizScore = () => {
    if (!activeModule) return 0;
    let correct = 0;
    activeModule.quiz.forEach((q, i) => {
      if (quizAnswers[i] === q.answer) correct++;
    });
    return correct;
  };

  const styles = {
    app: { minHeight: "100vh", background: "#0a0e1a", color: "#e2e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" },
    header: { background: "linear-gradient(135deg, #0f1729 0%, #1a2540 100%)", borderBottom: "1px solid #1e3a5f", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(10px)" },
    logo: { display: "flex", alignItems: "center", gap: "12px" },
    logoIcon: { width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #f59e0b, #ef4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: "bold", color: "white" },
    logoText: { fontSize: 18, fontWeight: 700, color: "#f8fafc", letterSpacing: "-0.3px" },
    logoSub: { fontSize: 11, color: "#64748b", letterSpacing: "1px", textTransform: "uppercase" },
    progressBar: { height: 4, background: "#1e3a5f", borderRadius: 2, overflow: "hidden", width: 120 },
    progressFill: { height: "100%", background: "linear-gradient(90deg, #f59e0b, #10b981)", borderRadius: 2, transition: "width 0.5s ease" },
    main: { maxWidth: 1100, margin: "0 auto", padding: "24px 16px" },
    dashTitle: { fontSize: 28, fontWeight: 800, color: "#f8fafc", marginBottom: 4, letterSpacing: "-0.5px" },
    dashSub: { fontSize: 14, color: "#64748b", marginBottom: 24 },
    statsRow: { display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" },
    statCard: { background: "linear-gradient(135deg, #111827, #1f2937)", border: "1px solid #1e3a5f", borderRadius: 12, padding: "14px 20px", flex: "1 1 120px", minWidth: 100 },
    statNum: { fontSize: 26, fontWeight: 800, color: "#f59e0b", lineHeight: 1.1 },
    statLabel: { fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: 4 },
    filterRow: { display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" },
    filterBtn: { padding: "6px 14px", borderRadius: 20, border: "1px solid #1e3a5f", background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: 12, fontWeight: 500, transition: "all 0.2s" },
    filterBtnActive: { background: "#f59e0b", border: "1px solid #f59e0b", color: "#0a0e1a", fontWeight: 700 },
    searchBox: { padding: "8px 14px", borderRadius: 8, border: "1px solid #1e3a5f", background: "#111827", color: "#e2e8f0", fontSize: 13, outline: "none", marginLeft: "auto", width: 200 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 },
    card: { background: "linear-gradient(135deg, #111827, #1a2235)", border: "1px solid #1e3a5f", borderRadius: 16, padding: "20px", cursor: "pointer", transition: "all 0.25s ease", position: "relative", overflow: "hidden" },
    cardHover: { borderColor: "#f59e0b", transform: "translateY(-2px)", boxShadow: "0 8px 24px rgba(245,158,11,0.15)" },
    cardIcon: { fontSize: 28, marginBottom: 10 },
    cardTitle: { fontSize: 15, fontWeight: 700, color: "#f8fafc", marginBottom: 6, lineHeight: 1.3 },
    cardCat: { display: "inline-block", padding: "2px 10px", borderRadius: 10, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 },
    cardDesc: { fontSize: 12, color: "#94a3b8", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
    cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: "1px solid #1e3a5f" },
    cardMeta: { fontSize: 11, color: "#475569" },
    checkBadge: { width: 20, height: 20, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "white" },
    // Module view
    backBtn: { display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: "1px solid #1e3a5f", background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: 13, marginBottom: 20 },
    modHeader: { marginBottom: 24 },
    modTitle: { fontSize: 24, fontWeight: 800, color: "#f8fafc", marginBottom: 6 },
    modCat: { fontSize: 12, color: "#f59e0b", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" },
    tabRow: { display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid #1e3a5f", paddingBottom: 1 },
    tab: { padding: "10px 18px", borderRadius: "8px 8px 0 0", border: "none", background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" },
    tabActive: { background: "#f59e0b", color: "#0a0e1a", fontWeight: 700 },
    lessonBox: { background: "#111827", border: "1px solid #1e3a5f", borderRadius: 16, padding: 24 },
    summary: { fontSize: 14, color: "#94a3b8", lineHeight: 1.7, marginBottom: 24, padding: "16px", background: "#0d1525", borderRadius: 10, borderLeft: "3px solid #f59e0b" },
    kpTitle: { fontSize: 12, fontWeight: 700, color: "#f59e0b", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 },
    kpList: { listStyle: "none", padding: 0, margin: 0 },
    kpItem: { display: "flex", gap: 10, marginBottom: 10, fontSize: 13, color: "#cbd5e1", lineHeight: 1.5 },
    kpDot: { width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", marginTop: 6, flexShrink: 0 },
    // Flashcard
    fcBox: { display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0" },
    fc: { width: "100%", maxWidth: 560, minHeight: 220, perspective: 1000, cursor: "pointer", marginBottom: 20 },
    fcInner: { position: "relative", width: "100%", height: 220, transformStyle: "preserve-3d", transition: "transform 0.5s", borderRadius: 16 },
    fcFront: { position: "absolute", width: "100%", height: "100%", backfaceVisibility: "hidden", background: "linear-gradient(135deg, #1e3a5f, #2563eb22)", border: "2px solid #2563eb44", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, boxSizing: "border-box" },
    fcBack: { position: "absolute", width: "100%", height: "100%", backfaceVisibility: "hidden", background: "linear-gradient(135deg, #1a3a1a, #10b98122)", border: "2px solid #10b98144", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28, boxSizing: "border-box", transform: "rotateY(180deg)" },
    fcQ: { fontSize: 15, fontWeight: 600, color: "#e2e8f0", textAlign: "center", lineHeight: 1.5 },
    fcA: { fontSize: 14, color: "#a7f3d0", textAlign: "center", lineHeight: 1.6 },
    fcHint: { fontSize: 11, color: "#475569", marginTop: 12 },
    fcNav: { display: "flex", gap: 12, alignItems: "center" },
    navBtn: { padding: "10px 20px", borderRadius: 8, border: "1px solid #1e3a5f", background: "#111827", color: "#e2e8f0", cursor: "pointer", fontSize: 13, fontWeight: 500 },
    fcCounter: { fontSize: 13, color: "#64748b", minWidth: 60, textAlign: "center" },
    // Quiz
    quizBox: { padding: "0" },
    qItem: { background: "#111827", border: "1px solid #1e3a5f", borderRadius: 14, padding: 20, marginBottom: 16 },
    qText: { fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 14, lineHeight: 1.5 },
    optBtn: { display: "block", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: 8, border: "1px solid #1e3a5f", background: "#0d1525", color: "#94a3b8", cursor: "pointer", fontSize: 13, marginBottom: 8, transition: "all 0.15s" },
    submitBtn: { padding: "12px 32px", background: "linear-gradient(135deg, #f59e0b, #ef4444)", border: "none", borderRadius: 10, color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 8 },
    scoreBox: { textAlign: "center", padding: "24px", background: "#111827", border: "1px solid #1e3a5f", borderRadius: 16, marginBottom: 20 },
    scoreBig: { fontSize: 48, fontWeight: 900, lineHeight: 1 },
    scoreLabel: { fontSize: 14, color: "#94a3b8", marginTop: 6 },
    completeBtn: { padding: "12px 32px", background: "linear-gradient(135deg, #10b981, #059669)", border: "none", borderRadius: 10, color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 16 }
  };

  const getCategoryColor = (cat) => {
    const colors = { Foundation: "#f59e0b", Security: "#ef4444", Technology: "#3b82f6", Billing: "#10b981" };
    return colors[cat] || "#6366f1";
  };

  if (view === "module" && activeModule) {
    const mod = activeModule;
    const fcCard = mod.flashcards[flashcardIndex];
    const quizScore = calcQuizScore();
    const totalQ = mod.quiz.length;

    return (
      <div style={styles.app}>
        <div style={styles.header}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>A</div>
            <div>
              <div style={styles.logoText}>AWS CCP Study</div>
              <div style={styles.logoSub}>CLF-C02 Prep</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: "#64748b" }}>{totalCompleted}/{MODULES.length} modules complete</div>
        </div>
        <div style={styles.main}>
          <button style={styles.backBtn} onClick={() => setView("dashboard")}>← Back to Dashboard</button>
          <div style={styles.modHeader}>
            <div style={{ ...styles.modCat, color: getCategoryColor(mod.category) }}>{mod.category}</div>
            <div style={styles.modTitle}>{mod.icon} {mod.title}</div>
          </div>
          <div style={styles.tabRow}>
            {["lesson", "flashcards", "quiz"].map(t => (
              <button key={t} style={{ ...styles.tab, ...(moduleView === t ? styles.tabActive : {}) }} onClick={() => setModuleView(t)}>
                {t === "lesson" ? "📖 Lesson" : t === "flashcards" ? "🃏 Flashcards" : "✏️ Quiz"}
              </button>
            ))}
          </div>

          {moduleView === "lesson" && (
            <div style={styles.lessonBox}>
              <div style={styles.summary}>{mod.summary}</div>
              <div style={styles.kpTitle}>Key Points</div>
              <ul style={styles.kpList}>
                {mod.keyPoints.map((kp, i) => (
                  <li key={i} style={styles.kpItem}>
                    <span style={styles.kpDot} />
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 24, textAlign: "right" }}>
                <button style={styles.submitBtn} onClick={() => setModuleView("flashcards")}>Practice Flashcards →</button>
              </div>
            </div>
          )}

          {moduleView === "flashcards" && (
            <div style={styles.fcBox}>
              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>Click card to reveal answer</div>
              <div style={styles.fc} onClick={() => setFlashcardFlipped(f => !f)}>
                <div style={{ ...styles.fcInner, transform: flashcardFlipped ? "rotateY(180deg)" : "none" }}>
                  <div style={styles.fcFront}>
                    <div style={{ fontSize: 11, color: "#f59e0b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Question</div>
                    <div style={styles.fcQ}>{fcCard.q}</div>
                    <div style={styles.fcHint}>↩ Tap to flip</div>
                  </div>
                  <div style={styles.fcBack}>
                    <div style={{ fontSize: 11, color: "#10b981", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Answer</div>
                    <div style={styles.fcA}>{fcCard.a}</div>
                  </div>
                </div>
              </div>
              <div style={styles.fcNav}>
                <button style={styles.navBtn} onClick={() => { setFlashcardIndex(i => Math.max(0, i - 1)); setFlashcardFlipped(false); }} disabled={flashcardIndex === 0}>← Prev</button>
                <span style={styles.fcCounter}>{flashcardIndex + 1} / {mod.flashcards.length}</span>
                <button style={styles.navBtn} onClick={() => { setFlashcardIndex(i => Math.min(mod.flashcards.length - 1, i + 1)); setFlashcardFlipped(false); }} disabled={flashcardIndex === mod.flashcards.length - 1}>Next →</button>
              </div>
              <div style={{ marginTop: 20 }}>
                <button style={styles.submitBtn} onClick={() => setModuleView("quiz")}>Take Quiz →</button>
              </div>
            </div>
          )}

          {moduleView === "quiz" && (
            <div style={styles.quizBox}>
              {quizSubmitted && (
                <div style={styles.scoreBox}>
                  <div style={{ ...styles.scoreBig, color: quizScore === totalQ ? "#10b981" : quizScore >= totalQ * 0.7 ? "#f59e0b" : "#ef4444" }}>
                    {quizScore}/{totalQ}
                  </div>
                  <div style={styles.scoreLabel}>{quizScore === totalQ ? "🎉 Perfect score!" : quizScore >= totalQ * 0.7 ? "Good work! Review missed questions." : "Keep studying — review the lesson!"}</div>
                  {quizScore >= totalQ * 0.7 && (
                    <button style={styles.completeBtn} onClick={() => { markComplete(mod.id); setView("dashboard"); }}>
                      ✓ Mark Complete & Continue
                    </button>
                  )}
                </div>
              )}
              {mod.quiz.map((q, qi) => {
                const userAns = quizAnswers[qi];
                const isCorrect = userAns === q.answer;
                return (
                  <div key={qi} style={{ ...styles.qItem, borderColor: quizSubmitted ? (isCorrect ? "#10b98144" : "#ef444444") : "#1e3a5f" }}>
                    <div style={styles.qText}>{qi + 1}. {q.q}</div>
                    {q.options.map((opt, oi) => {
                      let optStyle = { ...styles.optBtn };
                      if (quizSubmitted) {
                        if (oi === q.answer) optStyle = { ...optStyle, background: "#10b98122", border: "1px solid #10b981", color: "#a7f3d0" };
                        else if (oi === userAns && oi !== q.answer) optStyle = { ...optStyle, background: "#ef444422", border: "1px solid #ef4444", color: "#fca5a5" };
                      } else if (userAns === oi) {
                        optStyle = { ...optStyle, background: "#2563eb22", border: "1px solid #3b82f6", color: "#93c5fd" };
                      }
                      return (
                        <button key={oi} style={optStyle} disabled={quizSubmitted} onClick={() => setQuizAnswers(a => ({ ...a, [qi]: oi }))}>
                          {quizSubmitted && oi === q.answer ? "✓ " : quizSubmitted && oi === userAns && oi !== q.answer ? "✗ " : "  "}
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              {!quizSubmitted && (
                <button style={{ ...styles.submitBtn, opacity: Object.keys(quizAnswers).length < mod.quiz.length ? 0.5 : 1 }}
                  disabled={Object.keys(quizAnswers).length < mod.quiz.length}
                  onClick={() => setQuizSubmitted(true)}>
                  Submit Quiz ({Object.keys(quizAnswers).length}/{mod.quiz.length} answered)
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>A</div>
          <div>
            <div style={styles.logoText}>AWS CCP Study App</div>
            <div style={styles.logoSub}>CLF-C02 · freeCodeCamp Course</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>{progressPct}% complete</div>
            <div style={styles.progressBar}><div style={{ ...styles.progressFill, width: `${progressPct}%` }} /></div>
          </div>
        </div>
      </div>

      <div style={styles.main}>
        <div style={styles.dashTitle}>AWS Cloud Practitioner</div>
        <div style={styles.dashSub}>Interactive study guide based on the freeCodeCamp CLF-C02 course by Andrew Brown</div>

        <div style={styles.statsRow}>
          {[
            { num: MODULES.length, label: "Modules" },
            { num: MODULES.reduce((a, m) => a + m.flashcards.length, 0), label: "Flashcards" },
            { num: MODULES.reduce((a, m) => a + m.quiz.length, 0), label: "Quiz Questions" },
            { num: totalCompleted, label: "Completed" }
          ].map((s, i) => (
            <div key={i} style={styles.statCard}>
              <div style={styles.statNum}>{s.num}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={styles.filterRow}>
          {CATEGORIES.map(cat => (
            <button key={cat} style={{ ...styles.filterBtn, ...(filterCategory === cat ? styles.filterBtnActive : {}), color: filterCategory === cat ? "#0a0e1a" : getCategoryColor(cat) }} onClick={() => setFilterCategory(cat)}>
              {cat}
            </button>
          ))}
          <input style={styles.searchBox} placeholder="🔍 Search modules..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>

        <div style={styles.grid}>
          {filteredModules.map(mod => (
            <ModuleCard key={mod.id} mod={mod} isComplete={!!completedModules[mod.id]} onOpen={openModule} getCategoryColor={getCategoryColor} />
          ))}
        </div>

        {filteredModules.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div>No modules found for "{searchTerm}"</div>
          </div>
        )}

        <div style={{ marginTop: 32, padding: "20px 24px", background: "#111827", border: "1px solid #1e3a5f", borderRadius: 16, fontSize: 13, color: "#64748b" }}>
          <strong style={{ color: "#f59e0b" }}>📋 Exam Tips:</strong> CLF-C02 has 65 questions, 90-min limit, 700/1000 passing score.
          4 domains: Cloud Concepts (24%), Security (30%), Technology (34%), Billing (12%).
          Aim for 85%+ on practice exams. No penalty for wrong answers — answer every question.
        </div>
      </div>
    </div>
  );
}
