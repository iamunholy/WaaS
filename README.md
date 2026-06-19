# Website as a Service (WaaS) Platform

A fully functional, automated Website as a Service platform designed to dynamically provision, manage, and bill niche-specific WordPress websites (e.g., Dental Clinics, Restaurants). 

Built with modern, scalable architecture, this platform is designed to function similarly to Shopify, but tailored for managed WordPress hosting.

## 🚀 Features

*   **Automated Provisioning**: Instantly spins up isolated Docker containers running WordPress when a customer completes checkout.
*   **Dynamic Routing**: Utilizes Traefik to automatically route subdomains (e.g., `joesdental.mysites.com`) to the correct WordPress container with zero manual configuration.
*   **Multi-Tenant Architecture**: Complete resource and security isolation using a "Single Container per Customer" approach.
*   **Premium Customer Portal**: A Next.js frontend featuring a sleek, dark-mode Onboarding Wizard built with Tailwind CSS, shadcn/ui, and framer-motion.
*   **Centralized API**: A NestJS backend that handles JWT authentication, Stripe webhook processing, and Docker/WP-CLI orchestration.
*   **Restricted WP Access**: Customers receive a custom "WaaS Editor" role, allowing them to edit content via Gutenberg blocks while preventing them from breaking the site with malicious plugins.

## 🏗️ Architecture Stack

*   **Frontend**: Next.js, React, Tailwind CSS, shadcn/ui, Framer Motion
*   **Backend**: NestJS, Node.js, Prisma ORM, JWT
*   **Database**: PostgreSQL (SaaS DB), MySQL (WordPress DBs)
*   **Infrastructure**: Docker, Docker Compose, Traefik Reverse Proxy
*   **Automation**: WP-CLI, Child Process Orchestration

## 📂 Project Structure

```text
/waas-platform
├── /apps
│   ├── /customer-portal    # Next.js frontend for customers
│   └── /api-server         # NestJS backend API & Orchestrator
├── /docker
│   ├── /wp-base-template   # Optimized WordPress Dockerfile
│   └── docker-compose.yml  # Production Orchestration (Traefik, DBs, Apps)
└── README.md
```

## 🛠️ Getting Started (Local Development)

### 1. Prerequisites
*   Docker & Docker Compose installed and running.
*   Node.js v20+

### 2. Start the Cluster
Navigate to the `docker` directory and spin up the infrastructure:
```bash
cd docker
docker-compose up --build -d
```
This will start:
*   Traefik Reverse Proxy (Port 80)
*   PostgreSQL (SaaS Database)
*   MySQL (WordPress Shared Database)
*   NestJS API Server (Port 3001)
*   Next.js Customer Portal (Port 3000)

### 3. Access the Applications
*   **Customer Portal**: `http://localhost:3000`
*   **Traefik Dashboard**: `http://localhost:8080`
*   **NestJS API**: `http://localhost:3001/api`

## 🔒 Security

*   **Network Isolation**: WordPress containers do not expose ports directly to the host; they are only accessible via the Traefik proxy network.
*   **Authentication**: API endpoints are secured using JSON Web Tokens (JWT).
*   **Database Isolation**: The core SaaS data (billing, users) is kept in a separate PostgreSQL database, entirely isolated from the WordPress MySQL instances.

## 📝 License

This project is licensed under the MIT License.
