import React from 'react'
import type { Metadata } from 'next'
import LegalShell from '@/components/legal/LegalShell'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing client portal access, engineering deliverables, and professional service agreements.',
}

const SECTIONS = [
  { id: 'acceptance-of-terms', title: 'Acceptance of Terms' },
  { id: 'license-portal-access', title: 'License & Portal Access' },
  { id: 'ownership', title: 'Ownership & Intellectual Property' },
  { id: 'deliverables-scope', title: 'Deliverables & Statement of Work' },
  { id: 'client-obligations', title: 'Client Obligations & Approvals' },
  { id: 'payments-retainers', title: 'Payments, Retainers & Invoicing' },
  { id: 'support-slas', title: 'Support SLAs & Issue Triage' },
  { id: 'confidentiality', title: 'Confidentiality & Non-Disclosure' },
  { id: 'warranties', title: 'Warranties & Defect Resolution' },
  { id: 'limitation-of-liability', title: 'Limitation of Liability' },
  { id: 'termination-handover', title: 'Termination & Repository Handover' },
  { id: 'contact-information', title: 'Contact Information' },
]

export default function TermsOfServicePage() {
  return (
    <LegalShell
      currentTab="terms"
      title="Terms & Conditions"
      subtitle="These terms govern your access to the Client Portal, software deliverables, and professional digital services."
      lastUpdated="January 15, 2025"
      sections={SECTIONS}
    >
      {/* ── 1. Acceptance of Terms ── */}
      <section id="acceptance-of-terms" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Acceptance of Terms
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          By accessing the Client Portal, creating an authorized user account, reviewing staging deliverables, or executing a project proposal or retainer contract, your organization (&ldquo;Client&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) agrees to be legally bound by these Terms &amp; Conditions.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          These Terms constitute a legally binding agreement between the service provider and your corporate entity. If you are entering into these Terms on behalf of a company, partnership, or enterprise, you represent and warrant that you possess the legal authority to bind that entity to these provisions.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          These Terms apply in conjunction with any specific Statement of Work (&ldquo;SOW&rdquo;), Master Services Agreement (&ldquo;MSA&rdquo;), or ongoing Retainer Agreement entered into between the parties. In the event of an explicit conflict between these Terms and the terms of an executed SOW, the terms of the executed SOW shall take precedence regarding project specifics.
        </p>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          We reserve the right to modify or update these Terms periodically to reflect evolving regulatory frameworks or studio operational policies. Any updates will be published with an amended &ldquo;Last Updated&rdquo; timestamp, and continued access to our services constitutes acceptance of the revised Terms.
        </p>
      </section>

      {/* ── 2. License & Portal Access ── */}
      <section id="license-portal-access" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          License & Portal Access
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider grants authorized client personnel a non-exclusive, non-transferable, revocable license to access the authenticated Client Portal (&ldquo;Portal&rdquo;) strictly for managing project progress, inspecting staging previews, reviewing sprint deliverables, and managing invoices.
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Authorized User Accounts:</strong> Access is provisioned solely to verified corporate email accounts designated by your primary project contact. Sharing login credentials across multiple individuals or with external parties is strictly prohibited.
          </li>
          <li>
            <strong>Account Security Responsibilities:</strong> You are solely responsible for maintaining the confidentiality of your authentication credentials, securing local devices, and all actions taken under your account session.
          </li>
          <li>
            <strong>Infrastructure Integrity:</strong> You agree not to probe, scan, or test the vulnerability of the Portal or any connected network, nor breach authentication or security measures. Reverse engineering, decompiling, or attempting to derive the source code of the underlying portal software is strictly prohibited.
          </li>
          <li>
            <strong>Access Revocation:</strong> The service provider reserves the right to suspend or terminate portal access immediately if any account is found to be in violation of these Terms, engaged in fraudulent activities, or presenting a security threat to its systems.
          </li>
        </ul>
      </section>

      {/* ── 3. Ownership & Intellectual Property ── */}
      <section id="ownership" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Ownership & Intellectual Property
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider operates on a foundation of complete client ownership. Custom software engineering created for your business should belong entirely to your business:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>100% Client Deliverable Ownership:</strong> Upon full and final settlement of all milestone or project invoices, all custom software code, UI designs, bespoke animations, database migration scripts, and branding collateral created specifically for your project become your exclusive intellectual property.
          </li>
          <li>
            <strong>Pre-Existing Tooling & Open Source:</strong> The service provider retains ownership of pre-existing utility libraries, developer scripts, generic starter kits, and open-source frameworks embedded within your solution. The service provider grants you a perpetual, irrevocable, worldwide, royalty-free license to use, modify, and distribute these embedded components as part of the delivered software.
          </li>
          <li>
            <strong>Client-Supplied Assets:</strong> All logos, trademarks, copyrighted content, copywriting, photography, and brand assets provided by you remain your sole property. You grant the service provider a limited license to utilize these materials solely to execute your project.
          </li>
          <li>
            <strong>Portfolio Showcase Rights:</strong> Unless explicitly restricted by an executed mutual Non-Disclosure Agreement (NDA), the service provider retains the right to display screenshots, live URLs, and non-confidential project summaries in its portfolio and marketing collateral.
          </li>
        </ul>
      </section>

      {/* ── 4. Deliverables & Statement of Work ── */}
      <section id="deliverables-scope" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Deliverables & Statement of Work
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          All engineering initiatives, web development projects, and ongoing retainers are governed by written Statements of Work (&ldquo;SOW&rdquo;) or formalized project briefs mutually agreed upon prior to kickoff. Each SOW details:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>Specific design mockups, responsive breakpoints, and target browser support matrices (Chrome, Safari, Edge, Firefox).</li>
          <li>Frontend and backend technical architecture, database schemas, and external API integrations.</li>
          <li>Staged milestone deliverables, sprint schedules, and estimated production launch dates.</li>
          <li>Explicit acceptance criteria required for milestone approval and invoice release.</li>
        </ul>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <strong>Change Order Protocol:</strong> Any client-requested features, architectural modifications, third-party integrations, or workflow additions exceeding the specifications of the executed SOW will be formally documented as a Change Order. Change Orders outline associated timeline extensions and additional cost estimates, requiring written approval before engineering work begins.
        </p>
      </section>

      {/* ── 5. Client Obligations & Approvals ── */}
      <section id="client-obligations" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Client Obligations & Approvals
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Successful project delivery requires proactive collaboration and timely communication from your team. To maintain agreed milestone timelines, the Client agrees to:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Designate a Product Owner:</strong> Appoint a single primary point of contact authorized to make binding scope decisions, approve design comps, and sign off on development milestones.
          </li>
          <li>
            <strong>Asset & Content Delivery:</strong> Provide all necessary high-resolution logos, brand guidelines, copywriting, third-party API keys, and domain DNS access within five (5) business days of request. Delays in asset provision may result in day-for-day extensions to the project completion schedule.
          </li>
          <li>
            <strong>Timely Milestone Reviews:</strong> Review staging deployment previews and provide consolidated, constructive feedback within five (5) business days of milestone submission. In the absence of written feedback or rejection within this window, the deliverable shall be deemed accepted.
          </li>
          <li>
            <strong>Third-Party Licenses:</strong> Procure and maintain all requisite licenses for proprietary typography, external stock photography, third-party SaaS tools, and hosted database infrastructure.
          </li>
        </ul>
      </section>

      {/* ── 6. Payments, Retainers & Invoicing ── */}
      <section id="payments-retainers" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Payments, Retainers & Invoicing
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider bills on a milestone-based or recurring retainer structure as stipulated in your executed project agreement:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Standard Milestone Structure:</strong> Project engagements typically follow a structured schedule (e.g., 50% project deposit upon signing, 25% upon staging milestone acceptance, and 25% prior to final production deployment and repository handover).
          </li>
          <li>
            <strong>Payment Terms:</strong> Invoices are payable within fifteen (15) calendar days from the date of issuance (Net 15) unless alternative terms are specified in an executed Master Services Agreement.
          </li>
          <li>
            <strong>Overdue Balances:</strong> Invoices remaining unpaid past thirty (30) days are subject to a late charge of 1.5% per month (or the maximum statutory rate). The service provider reserves the right to suspend development sprints and staging environments for accounts with delinquent balances.
          </li>
          <li>
            <strong>Third-Party Infrastructure Expenses:</strong> Client is directly responsible for all third-party hosting costs (Vercel, AWS, GCP), domain registration fees, transactional email services, and SaaS subscription fees required to operate the application.
          </li>
          <li>
            <strong>Accepted Payment Methods:</strong> Payments are processed securely via Stripe or international wire transfer in USD or INR. All payments are non-refundable once milestone sign-off is completed.
          </li>
        </ul>
      </section>

      {/* ── 7. Support SLAs & Issue Triage ── */}
      <section id="support-slas" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Support SLAs & Issue Triage
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Clients enrolled in active maintenance retainers or active warranty periods receive priority technical support governed by the applicable Service Level Agreement (SLA):
        </p>
        <div className="border border-neutral-200 rounded-lg overflow-hidden my-5">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-800 font-semibold">
              <tr>
                <th className="py-3 px-4">Severity Tier</th>
                <th className="py-3 px-4">Incident Scope</th>
                <th className="py-3 px-4">Target Response</th>
                <th className="py-3 px-4">Target Resolution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-500">
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Priority 1 (Critical)</td>
                <td className="py-3 px-4">Complete production outage, checkout flow failure, critical data breach</td>
                <td className="py-3 px-4 font-medium text-neutral-900">&lt; 2 hours (24/7)</td>
                <td className="py-3 px-4">&lt; 8 hours</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Priority 2 (Major)</td>
                <td className="py-3 px-4">Significant feature degradation, broken forms, core workflow impaired</td>
                <td className="py-3 px-4 font-medium text-neutral-900">&lt; 8 business hours</td>
                <td className="py-3 px-4">&lt; 24 hours</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-neutral-900">Priority 3 (Normal)</td>
                <td className="py-3 px-4">Minor layout inconsistencies, copywriting tweaks, non-blocking bug</td>
                <td className="py-3 px-4">24 – 48 business hours</td>
                <td className="py-3 px-4">Next scheduled release</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Support tickets may be submitted through the Client Portal ticket desk. Incident escalation procedures are available for retainer accounts.
        </p>
      </section>

      {/* ── 8. Confidentiality & Non-Disclosure ── */}
      <section id="confidentiality" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Confidentiality & Non-Disclosure
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Both the service provider and the Client agree to maintain confidentiality regarding proprietary and technical information disclosed throughout the engagement:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Definition of Confidential Information:</strong> Includes all business plans, customer lists, financial metrics, software source code, database architectures, security credentials, and product specifications not publicly disclosed.
          </li>
          <li>
            <strong>Non-Disclosure Covenants:</strong> Neither party shall disclose the other party&apos;s Confidential Information to any third party without prior written consent, except to employees and contractors bound by equivalent non-disclosure terms.
          </li>
          <li>
            <strong>Permitted Exceptions:</strong> Confidentiality obligations do not apply to information that is publicly known through no breach of these Terms, already in the recipient&apos;s lawful possession prior to disclosure, or required to be disclosed by court order.
          </li>
          <li>
            <strong>Custom Mutual NDAs:</strong> The service provider may execute custom mutual Non-Disclosure Agreements provided by clients prior to the exchange of technical specifications.
          </li>
        </ul>
      </section>

      {/* ── 9. Warranties & Defect Resolution ── */}
      <section id="warranties" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Warranties & Defect Resolution
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          The service provider aims to deliver reliable software and provides a thirty (30) calendar day bug warranty following production launch:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Warranty Coverage:</strong> During the 30-day warranty window, the service provider will investigate, diagnose, and resolve reproducible functional bugs or divergences from the agreed Statement of Work at no additional cost.
          </li>
          <li>
            <strong>Warranty Exclusions:</strong> This warranty does not cover defects caused by: client alterations to the source code, third-party plugin updates introduced post-launch, changes to external API schemas, hosting provider outages, or modifications by third-party contractors.
          </li>
          <li>
            <strong>Disclaimer of Implied Warranties:</strong> Except as expressly provided herein, the service provider delivers all services on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis, disclaiming all implied warranties of merchantability, fitness for a particular purpose, and non-infringement to the fullest extent permitted by law.
          </li>
        </ul>
      </section>

      {/* ── 10. Limitation of Liability ── */}
      <section id="limitation-of-liability" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Limitation of Liability
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          To the maximum extent permitted under applicable law, the liability of the parties under these Terms is strictly governed by the following mutual limitations:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Consequential Damages Waiver:</strong> Under no circumstances shall either the service provider, its directors, employees, or contractors be liable for any indirect, incidental, special, exemplary, or consequential damages—including loss of profits, lost revenue, lost customer goodwill, business interruption, or data corruption.
          </li>
          <li>
            <strong>Aggregate Liability Cap:</strong> The total cumulative liability of the service provider arising out of or related to these Terms, the Client Portal, or the delivered services shall not exceed the total fees paid by the Client to the service provider in the three (3) months preceding the incident giving rise to liability.
          </li>
          <li>
            <strong>Force Majeure:</strong> Neither party will be held liable for failure or delay in performance caused by circumstances beyond reasonable control, including acts of God, war, terrorism, internet backbone outages, power grid failures, or cloud infrastructure provider downtimes.
          </li>
        </ul>
      </section>

      {/* ── 11. Termination & Repository Handover ── */}
      <section id="termination-handover" className="scroll-mt-24 space-y-4 pb-10 border-b border-neutral-100">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Termination & Repository Handover
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          Either party may terminate an ongoing project agreement or monthly maintenance retainer in accordance with the following terms:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          <li>
            <strong>Termination for Convenience:</strong> Either party may terminate a project or monthly retainer by providing thirty (30) calendar days written notice to the other party.
          </li>
          <li>
            <strong>Termination for Cause:</strong> Either party may terminate immediately upon written notice if the other party materially breaches any provision of these Terms and fails to cure such breach within fourteen (14) days of written notice.
          </li>
          <li>
            <strong>Final Settlement:</strong> Upon termination, the Client shall pay for all engineering hours completed and milestone deliverables achieved up to the effective termination date.
          </li>
          <li>
            <strong>Orderly Repository Handover:</strong> Within five (5) business days of final payment clearance, the service provider will transfer administrative ownership of private Git repositories, deployment configurations, asset packages, and third-party credentials to the Client.
          </li>
          <li>
            <strong>Survival of Provisions:</strong> Provisions governing Intellectual Property Ownership, Confidentiality, Warranties, and Limitation of Liability shall survive contract termination in perpetuity.
          </li>
        </ul>
      </section>

      {/* ── 12. Contact Information ── */}
      <section id="contact-information" className="scroll-mt-24 space-y-4 pb-16">
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-neutral-950">
          Contact Information
        </h2>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-500">
          If you have questions regarding these Terms &amp; Conditions, require contractual amendments, or need assistance from our engineering and legal team, please reach out directly:
        </p>
        <div className="p-5 rounded-xl border border-neutral-200 bg-neutral-50/60 space-y-2 text-[14.5px] text-neutral-600">
          <p className="font-semibold text-neutral-900">Service Provider — Contract Administration</p>
          <p>For contact details, refer to your service agreement or submit a request through the Client Portal.</p>
          <p className="text-xs text-neutral-400 pt-1">
            Official operational hours: Monday through Friday, 9:00 AM – 6:00 PM IST. Enterprise SLA emergency escalations are active 24/7/365.
          </p>
        </div>
      </section>
    </LegalShell>
  )
}
