import React from 'react'
import type { Metadata } from 'next'
import LegalShell from '@/components/legal/LegalShell'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how the service provider protects, processes, and safeguards client data, codebases, and digital assets.',
}

const SECTIONS = [
  { id: 'overview', title: 'Overview & Commitment' },
  { id: 'information-collected', title: 'Information We Collect' },
  { id: 'how-we-use-data', title: 'How We Use Project Data' },
  { id: 'security-protection', title: 'Security & Infrastructure Protection' },
  { id: 'codebase-confidentiality', title: 'Client Codebase & Asset Confidentiality' },
  { id: 'subprocessors', title: 'Third-Party Subprocessors' },
  { id: 'cookies-sessions', title: 'Cookies & Session Storage' },
  { id: 'retention-offboarding', title: 'Data Retention & Offboarding' },
  { id: 'client-rights', title: 'Client Rights & Compliance' },
  { id: 'contact-information', title: 'Contact & Legal Inquiries' },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      currentTab="privacy"
      title="Privacy Policy"
      subtitle="Your business data, intellectual property, and website infrastructure are handled with care and confidentiality."
      lastUpdated="January 15, 2025"
      sections={SECTIONS}
    >
      {/* ── 1. Overview & Commitment ── */}
      <section id="overview" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Overview & Commitment
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider (referred to as &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) delivers custom web applications, enterprise digital portals, and performance-driven websites. We recognize that our clients entrust us with proprietary business logic, mission-critical infrastructure, and confidential brand assets.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          This Privacy Policy sets forth our protocols for gathering, managing, securing, and handling information through the Client Portal, active engineering repositories, and associated client communication channels. It applies to all corporate representatives, product managers, and authorized personnel accessing our services.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We operate under a strict Zero-Commercialization doctrine: the service provider will never monetize, lease, license, or transfer your company data, client telemetry, customer records, or codebase to external data brokers or third-party advertising services.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Furthermore, we explicitly guarantee that client source code, design system tokens, database schemas, and proprietary business materials will never be supplied to, ingested by, or used to train public machine learning or artificial intelligence models without your prior written authorization.
        </p>
      </section>

      {/* ── 2. Information We Collect ── */}
      <section id="information-collected" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Information We Collect
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          In order to fulfill our engineering contracts, manage ongoing development sprints, and provision authenticated access to client infrastructure, the service provider collects specific categories of technical, contractual, and operational data:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Authorized Stakeholder Information:</strong> Legal corporate entity name, registered office address, primary project manager names, enterprise email addresses, direct contact telephone numbers, and designated administrative billing points of contact.
          </li>
          <li>
            <strong>Authentication & Session Credentials:</strong> Cryptographically salted and hashed authentication secrets, one-time verification tokens, multi-factor authentication metadata, and time-stamped access tokens used to secure your authenticated Client Portal dashboard.
          </li>
          <li>
            <strong>Project Specifications & Engineering Assets:</strong> Design files (including Figma prototypes and Adobe Creative Cloud packages), brand style guides, copywriting drafts, typography licensing files, user persona documentation, and functional requirement briefs.
          </li>
          <li>
            <strong>Infrastructure Keys & Third-Party Integrations:</strong> Scoped cloud service provider credentials (e.g., AWS IAM roles, Google Cloud service account keys, Vercel team tokens), CMS read/write API keys, payment gateway sandbox credentials (Stripe), and transactional email provider configurations provided specifically to orchestrate deployments.
          </li>
          <li>
            <strong>Staging & Test Data:</strong> Anonymized mock databases, product catalogue samples, seed data, and schema definitions provided by your engineering team to validate application workflows prior to production rollout.
          </li>
          <li>
            <strong>Portal Telemetry & Audit Logs:</strong> Access records including source IP addresses, browser user-agent strings, operating system versions, feature navigation flows, deployment trigger timestamps, and security audit events recorded during portal usage.
          </li>
        </ul>
      </section>

      {/* ── 3. How We Use Project Data ── */}
      <section id="how-we-use-data" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          How We Use Project Data
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider uses collected information solely to perform contractual obligations and deliver digital solutions. Specific operational purposes include:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Engineering & Frontend Development:</strong> Architecting, coding, debugging, and testing custom Next.js, React, Node.js, and TypeScript web applications based on your Statement of Work.
          </li>
          <li>
            <strong>Cloud Infrastructure Provisioning:</strong> Setting up and managing isolated staging, preview, and production deployment environments across enterprise edge networks and cloud providers.
          </li>
          <li>
            <strong>Sprint Collaboration & Milestone Reviews:</strong> Providing interactive project tracking, staging preview links, sprint velocity updates, and technical deliverable documentation through the Client Portal.
          </li>
          <li>
            <strong>Quality Assurance & Automated Testing:</strong> Running continuous integration (CI) test suites, unit testing, visual regression analysis, accessibility audits (WCAG 2.1 AA), and Core Web Vitals performance benchmarks.
          </li>
          <li>
            <strong>Billing Administration & Contract Management:</strong> Generating milestone invoices, tracking retainer hours, documenting scope change orders, and issuing tax-compliant receipts.
          </li>
          <li>
            <strong>Support SLA Delivery:</strong> Monitoring system uptime, triaging submitted support tickets, resolving defects during the warranty window, and conducting routine maintenance updates.
          </li>
        </ul>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We do not use automated decision-making algorithms, profiling systems, or behavioral analytics engines to make decisions regarding your account or contractual status.
        </p>
      </section>

      {/* ── 4. Security & Infrastructure Protection ── */}
      <section id="security-protection" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Security & Infrastructure Protection
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Security is integral to the service provider&apos;s engineering practices. We implement physical, technical, and administrative controls designed to prevent unauthorized access, data alteration, disclosure, or destruction:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Transport Layer Security (TLS 1.3):</strong> All portal communication, staging endpoints, and API requests enforce TLS 1.3 encryption with strict HTTP Strict Transport Security (HSTS) preloading to eliminate downgrade and man-in-the-middle attacks.
          </li>
          <li>
            <strong>At-Rest Data Encryption (AES-256):</strong> All persistent data stores, client configuration files, and automated database backups are encrypted at rest using AES-256 with automatically rotated KMS keys.
          </li>
          <li>
            <strong>Principle of Least Privilege (PoLP):</strong> Access to client deployment repositories, production environment variables, and administrative server consoles is restricted strictly to engineers actively assigned to your project.
          </li>
          <li>
            <strong>Ephemeral Secrets & Vault Management:</strong> Production secrets and third-party API credentials are never committed to version control repositories. Secrets are managed through encrypted vaults (e.g., Doppler, Vercel Encrypted Secrets) with real-time audit logging.
          </li>
          <li>
            <strong>Continuous Security Scanning:</strong> Automated dependency vulnerability scanners (GitHub Dependabot, Snyk) run on every code push, and static application security testing (SAST) is integrated directly into deployment pipelines.
          </li>
          <li>
            <strong>Rapid Incident Response:</strong> In the event of a suspected security vulnerability or credential exposure, our emergency incident team initiates containment protocols immediately, with formal client notification guaranteed within two (2) hours of verification.
          </li>
        </ul>
      </section>

      {/* ── 5. Client Codebase & Asset Confidentiality ── */}
      <section id="codebase-confidentiality" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Client Codebase & Asset Confidentiality
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We recognize that your bespoke codebase, digital assets, and proprietary workflows constitute vital corporate intellectual property and competitive advantage. We uphold the following rigorous confidentiality practices:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Mutual Non-Disclosure Safeguards:</strong> All studio engineers, designers, and project managers are bound by comprehensive employment confidentiality agreements. We routinely execute mutual corporate NDAs prior to accessing proprietary client materials.
          </li>
          <li>
            <strong>Clean-Room Isolation:</strong> Client repositories are maintained in completely isolated private Git organizations. Code authored for your organization is never shared with, licensed to, or reused within any other client engagement.
          </li>
          <li>
            <strong>Workstation Endpoint Security:</strong> All developer workstations enforce full-disk encryption (FileVault / BitLocker), biometric authentication, automatic operating system security patching, and centralized remote-wipe capabilities.
          </li>
          <li>
            <strong>Repository Handover Protocol:</strong> Upon project delivery and milestone settlement, primary Git repository ownership and administrative rights are fully transferred to your organization, with local development caches wiped according to our offboarding schedule.
          </li>
        </ul>
      </section>

      {/* ── 6. Third-Party Subprocessors ── */}
      <section id="subprocessors" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Third-Party Subprocessors
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          To provide cloud hosting, content delivery networks, automated deployments, and payment processing, the service provider engages vetted subprocessors. Each vendor is evaluated for applicable data protection standards:
        </p>
        <div className="border border-neutral-200 rounded-lg overflow-hidden my-5">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-800 font-semibold">
              <tr>
                <th className="py-3 px-4">Subprocessor</th>
                <th className="py-3 px-4">Core Function</th>
                <th className="py-3 px-4">Data Processed</th>
                <th className="py-3 px-4">Location / Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-500">
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Vercel Inc.</td>
                <td className="py-3 px-4">Edge Hosting & Serverless Functions</td>
                <td className="py-3 px-4">Compiled Frontend Assets, Edge Logs</td>
                <td className="py-3 px-4">USA / Global CDN (SOC 2)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Google Cloud (GCP)</td>
                <td className="py-3 px-4">Cloud Database & Storage Infrastructure</td>
                <td className="py-3 px-4">Encrypted Backups, Staging Datastores</td>
                <td className="py-3 px-4">USA / Regional Zones (ISO 27001)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Stripe, Inc.</td>
                <td className="py-3 px-4">Invoicing & Retainer Payment Gateway</td>
                <td className="py-3 px-4">Billing Names, Payment Metadata</td>
                <td className="py-3 px-4">USA / EU (PCI-DSS Level 1)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Resend / SendGrid</td>
                <td className="py-3 px-4">Transactional Email Delivery</td>
                <td className="py-3 px-4">Recipient Email, Delivery Status</td>
                <td className="py-3 px-4">USA (SOC 2 Type II)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">GitHub Inc.</td>
                <td className="py-3 px-4">Private Version Control & CI/CD</td>
                <td className="py-3 px-4">Source Code, Commit Logs, Releases</td>
                <td className="py-3 px-4">USA (SOC 1 / SOC 2)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We execute formal Data Processing Addendums (DPAs) incorporating standard contractual clauses with all subprocessors to ensure equivalent standards of data protection across international boundaries.
        </p>
      </section>

      {/* ── 7. Cookies & Session Storage ── */}
      <section id="cookies-sessions" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Cookies & Session Storage
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The Client Portal utilizes cookies and browser storage technologies strictly necessary for functional operation, security verification, and authenticated session management:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Essential Authentication Tokens:</strong> Secure HTTP-only cookies storing cryptographic session tokens that authenticate your client portal identity and prevent Cross-Site Request Forgery (CSRF).
          </li>
          <li>
            <strong>User Preference State:</strong> Local storage values storing non-sensitive interface preferences, including dark/light theme mode, expanded sidebar states, and active project dashboard views.
          </li>
          <li>
            <strong>Security & Bot Mitigation Tokens:</strong> Transient verification cookies used by web application firewalls (WAF) to detect DDoS threats and automated scraping attempts.
          </li>
        </ul>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We strictly prohibit and do not implement third-party advertising cookies, cross-domain retargeting pixels (such as Meta Pixel, TikTok Ads, or Google Ads Remarketing), or invasive fingerprinting scripts within our authenticated client portal.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Authorized portal sessions automatically time out after fourteen (14) days of continuous inactivity to minimize the risk of unauthorized workstation access.
        </p>
      </section>

      {/* ── 8. Data Retention & Offboarding ── */}
      <section id="retention-offboarding" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Data Retention & Offboarding
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider enforces structured data retention lifecycles to ensure client information is kept only for as long as necessary to satisfy engineering, legal, and operational commitments:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Active Client Engagement Period:</strong> All project specifications, staging environments, ticket histories, and design files are preserved for the active duration of your development agreement or monthly maintenance retainer.
          </li>
          <li>
            <strong>Post-Handover Archival (90 Days):</strong> Following final production launch and milestone acceptance, temporary staging databases and preview deployments are maintained for ninety (90) days to support the 30-day bug warranty window.
          </li>
          <li>
            <strong>Automated Purging Protocol:</strong> After ninety (90) days following contract conclusion, staging environments, temporary API keys, and local development copies are permanently scrubbed and deleted from studio systems.
          </li>
          <li>
            <strong>Statutory Financial Records (7 Years):</strong> Invoices, milestone receipts, executed statements of work, and tax accounting records are retained for seven (7) years to comply with statutory legal, auditing, and tax obligations.
          </li>
        </ul>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Clients may submit a formal written Data Deletion Request upon contract conclusion to request immediate, expedited destruction of all non-statutory staging records within ten (10) business days.
        </p>
      </section>

      {/* ── 9. Client Rights & Compliance ── */}
      <section id="client-rights" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Client Rights & Compliance
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Regardless of geographic location, the service provider extends privacy rights and data management autonomy to all client organizations, aligned with applicable privacy standards:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Right to Access & Data Portability:</strong> You may request a complete export of personal data, contact records, and portal audit logs maintained by the service provider in structured, machine-readable JSON or CSV format.
          </li>
          <li>
            <strong>Right to Rectification:</strong> You possess the right to correct, amend, or update any inaccurate or incomplete company or contact details at any time via your Client Portal settings or by notifying our support team.
          </li>
          <li>
            <strong>Right to Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> You may request permanent deletion of your personal account records and staging data where statutory retention obligations do not apply.
          </li>
          <li>
            <strong>Right to Restrict Processing:</strong> You may request temporary suspension of data processing during formal dispute proceedings or pending verification of data accuracy.
          </li>
          <li>
            <strong>Right to Object & Revoke Consent:</strong> You have the unconditional right to withdraw consent for any optional marketing communications, case study features, or non-essential updates at any time without penalty.
          </li>
        </ul>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          All formal privacy requests are verified and processed within thirty (30) calendar days of receipt with zero processing fees.
        </p>
      </section>

      {/* ── 10. Contact & Legal Inquiries ── */}
      <section id="contact-information" className="scroll-mt-24 space-y-4 pb-16">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Contact & Legal Inquiries
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          If you have questions regarding this Privacy Policy, wish to exercise statutory data rights, or require our standard corporate Data Processing Addendum (DPA) for internal enterprise compliance, please reach out to our dedicated privacy and legal counsel:
        </p>
        <div className="p-5 rounded-xl border border-neutral-200 bg-neutral-50/60 space-y-2 text-[14.5px] text-neutral-600">
          <p className="font-semibold text-neutral-900">Service Provider — Legal & Data Protection Contact</p>
          <p>
            For contact details, refer to your service agreement.
          </p>
          <p>
            Contact inquiries may also be submitted through the Client Portal.
          </p>
          <p className="text-xs text-neutral-400 pt-1">
            Standard support hours: Monday through Friday, 9:00 AM – 6:00 PM IST. Priority security disclosures are monitored 24/7.
          </p>
        </div>
      </section>
    </LegalShell>
  )
}
