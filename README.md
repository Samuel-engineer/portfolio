# Samuel Tan · AI/ML Engineer portfolio

Personal portfolio of an AI/ML engineer, built with **Next.js 15** and hosted on **AWS Amplify Hosting**. Amplify is connected to GitHub and builds the site on every push to `main`. The infrastructure is defined with **AWS CDK (Python)**.

- Live site: [https://main.d1pak3r2dr315a.amplifyapp.com/](https://main.d1pak3r2dr315a.amplifyapp.com/) (the `AmplifyAppUrl` output of the stack)
- Repository: https://github.com/Samuel-engineer/portfolio

## What's on the page

The site is a single page, available in English and French (toggle in the hero and in the floating nav, choice saved in `localStorage`).

| Section | Content |
|---|---|
| Hero | Name, role, tagline, call-to-action buttons, social links, interactive particle canvas |
| About | Personal story, availability, CV download |
| Skills | Skills grouped by domain: GenAI and agents, cloud and IaC, ML and MLOps, backend and data |
| Projects | Work-study, internship and personal projects (voice assistant, RAG pipeline, CrewAI market researcher, MLOps maintenance, this portfolio) |
| Experience | Timeline of work and education |
| Contact | Contact details and a contact form |

Texts live in `portfolio/lib/translations.ts`. Project tags and links are in `portfolio/app/page.tsx`.

## AWS architecture

```
GitHub (main) ──push──▶ AWS Amplify Hosting ──build (pnpm)──▶ Next.js (WEB_COMPUTE) ──HTTPS + CDN──▶ visitors
                          (branch "main", stage PRODUCTION)

GitHub Actions (CI): pnpm build of the front + cdk synth, on every PR and push
```

| AWS service | Role in the project | Defined in |
|---|---|---|
| AWS Amplify Hosting | Connected to the GitHub repo, builds and serves the Next.js app with HTTPS and a CDN. Monorepo build spec with `appRoot: portfolio` | `stacks/frontend_stack.py` |
| AWS Secrets Manager | Holds the GitHub token (`githubToken`) that Amplify uses to read the repository | referenced in `stacks/frontend_stack.py` |
| AWS CloudFormation / CDK | Infrastructure as code, reproducible with one `cdk deploy` | `app.py`, `stacks/` |

## Deploy it yourself

Prerequisites: Node 22, pnpm 9, Python 3.13, [uv](https://docs.astral.sh/uv/), the AWS CLI with credentials, and a GitHub token stored in Secrets Manager under the name `githubToken`.

```powershell
Copy-Item .env.example .env      # set CDK_DEFAULT_ACCOUNT, CDK_DEFAULT_REGION
uv sync
npx aws-cdk bootstrap
npx aws-cdk deploy
# Outputs: AmplifyAppUrl, AmplifyAppId
```

After that, every push to `main` triggers an Amplify build.

## Local development

```powershell
cd portfolio
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
```

## Tech stack

Next.js 15, React, TypeScript, Tailwind CSS 3, shadcn/ui (Radix), Framer Motion, Lucide icons. AWS CDK v2 (Python) with `aws-cdk.aws-amplify-alpha`, and GitHub Actions for CI.

## Project structure

```
app.py, config.py, cdk.json     CDK entry point and configuration (.env)
stacks/frontend_stack.py        Amplify Hosting connected to GitHub
.github/workflows/ci.yml        CI: front build and CDK synth
portfolio/app/                  Next.js app (page, layout, global CSS)
portfolio/components/           Sections and UI components
portfolio/lib/                  i18n provider and translations
portfolio/public/               Images and CV
```
