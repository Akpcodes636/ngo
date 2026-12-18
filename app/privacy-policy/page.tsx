import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site, contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy & Data Protection Policy",
  description:
    "How Healthy Golden Years Initiative collects, uses, protects and shares personal data, in line with the Nigeria Data Protection Act 2023 and the NDPC General Application and Implementation Directive 2025.",
};

const LAST_UPDATED = "18 December 2026";
const DP_EMAIL = contact.whatsapp; // info@healthygoldenyears.care
const NDPC_URL = "https://ndpc.gov.ng";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mt-12 text-2xl font-semibold text-forest-800">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-warm">
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-forest-400">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const sections = [
  { id: "who-we-are", label: "1. Who we are" },
  { id: "legal-framework", label: "2. Legal framework" },
  { id: "information-we-collect", label: "3. Information we collect" },
  { id: "how-we-use", label: "4. How we use your data & lawful basis" },
  { id: "payments", label: "5. Payment processing" },
  { id: "sharing", label: "6. How we share your data" },
  { id: "transfers", label: "7. Cross-border transfers" },
  { id: "retention", label: "8. How long we keep your data" },
  { id: "security", label: "9. How we protect your data" },
  { id: "breach", label: "10. Data breaches" },
  { id: "your-rights", label: "11. Your rights" },
  { id: "vulnerable", label: "12. Older adults & vulnerable persons" },
  { id: "cookies", label: "13. Cookies & analytics" },
  { id: "links", label: "14. Third-party links" },
  { id: "changes", label: "15. Changes to this policy" },
  { id: "contact", label: "16. Contact us & complaints" },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-forest-600">
          Privacy
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-forest-800 sm:text-4xl">
          Privacy &amp; Data Protection Policy
        </h1>
        <p className="mt-4 text-[15px] text-stone-warm">
          Last updated: {LAST_UPDATED}
        </p>

        <p className="mt-6 rounded-md border border-forest-100 bg-white p-6 text-[15px] leading-relaxed text-stone-warm">
          {site.name} (&ldquo;{site.shortName},&rdquo; &ldquo;we,&rdquo;
          &ldquo;us&rdquo; or &ldquo;our&rdquo;) is committed to protecting your
          personal data and respecting your privacy. This policy explains what
          personal data we collect, why we collect it, how we use and protect
          it, who we share it with, and the rights you have over your data. It is
          prepared in accordance with the{" "}
          <strong className="font-semibold text-forest-800">
            Nigeria Data Protection Act 2023 (NDPA)
          </strong>{" "}
          and the Nigeria Data Protection Commission&rsquo;s{" "}
          <strong className="font-semibold text-forest-800">
            General Application and Implementation Directive (GAID) 2025
          </strong>
          .
        </p>

        {/* Table of contents */}
        <nav
          aria-label="Policy contents"
          className="mt-8 rounded-md border border-forest-100 bg-white/60 p-6"
        >
          <h2 className="text-sm font-bold uppercase tracking-wide text-forest-700">
            Contents
          </h2>
          <ol className="mt-3 grid gap-1.5 text-[15px] text-forest-700 sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="underline decoration-forest-300 underline-offset-2 hover:text-forest-900"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 1 */}
        <Section id="who-we-are" title="1. Who we are">
          <p>
            {site.name} is a non-governmental, not-for-profit organisation based
            in Nigeria that promotes preventive health, self-care and dignity for
            older adults and vulnerable people. For the purposes of the NDPA, we
            are the <strong>data controller</strong> responsible for the personal
            data described in this policy.
          </p>
          <p>Our contact details are:</p>
          <Bullets
            items={[
              <>
                <strong>Organisation:</strong> {site.name}
              </>,
              <>
                <strong>Address:</strong> {contact.addressLine1},{" "}
                {contact.addressLine2}
              </>,
              <>
                <strong>Email (data protection enquiries):</strong>{" "}
                <a
                  href={`mailto:${DP_EMAIL}`}
                  className="text-forest-700 underline underline-offset-2"
                >
                  {DP_EMAIL}
                </a>
              </>,
              <>
                <strong>Phone:</strong> {contact.phone}
              </>,
            ]}
          />
          <p>
            If your enquiry relates specifically to your personal data or your
            rights, please mark it for the attention of our{" "}
            <strong>Data Protection contact</strong> at the email above.
          </p>
        </Section>

        {/* 2 */}
        <Section id="legal-framework" title="2. Legal framework">
          <p>
            We process personal data in line with the NDPA and GAID, and we are
            subject to the oversight of the{" "}
            <strong>Nigeria Data Protection Commission (NDPC)</strong>. Where our
            processing activities meet the thresholds for a &ldquo;data
            controller of major importance&rdquo; under the NDPA and GAID, we will
            register with the NDPC and appoint a Data Protection Officer as
            required.
          </p>
          <p>We follow the core data-protection principles. We ensure that personal data is:</p>
          <Bullets
            items={[
              "Processed lawfully, fairly and in a transparent manner;",
              "Collected for specified, explicit and legitimate purposes, and not used in a way incompatible with those purposes;",
              "Adequate, relevant and limited to what is necessary (data minimisation);",
              "Accurate and, where necessary, kept up to date;",
              "Kept for no longer than is necessary for the purposes for which it was collected;",
              "Processed in a manner that ensures appropriate security, integrity and confidentiality.",
            ]}
          />
          <p>
            We are accountable for, and can demonstrate our compliance with, these
            principles.
          </p>
        </Section>

        {/* 3 */}
        <Section id="information-we-collect" title="3. Information we collect">
          <p>
            We only collect the personal data we need to deliver our work and
            respond to you. Depending on how you interact with us, this may
            include:
          </p>
          <p className="font-semibold text-forest-800">
            a. When you make a donation
          </p>
          <Bullets
            items={[
              "Your full name (or &ldquo;Anonymous Donor&rdquo; if you choose to give anonymously);",
              "Your email address;",
              "Your phone number;",
              "Your address;",
              "The donation amount and an optional message you provide;",
              "A reference number and the status of your transaction.",
            ]}
          />
          <p className="font-semibold text-forest-800">
            b. When you subscribe to our newsletter
          </p>
          <Bullets items={["Your email address."]} />
          <p className="font-semibold text-forest-800">
            c. When you contact us or express interest in volunteering,
            partnering or advocacy
          </p>
          <Bullets
            items={[
              "Your name, email address and (if provided) phone number;",
              "The subject and content of your message, and any details you choose to share.",
            ]}
          />
          <p className="font-semibold text-forest-800">
            d. Technical information collected automatically
          </p>
          <Bullets
            items={[
              "Limited technical data such as your approximate access details and basic log information, used to keep the website secure and working correctly.",
            ]}
          />
          <p>
            We do <strong>not</strong> intentionally collect sensitive personal
            data (such as health, religious or biometric data) through this
            website. Please do not include sensitive personal data in free-text
            fields such as donation messages or contact enquiries unless it is
            necessary, and only where you are comfortable doing so.
          </p>
        </Section>

        {/* 4 */}
        <Section id="how-we-use" title="4. How we use your data & lawful basis">
          <p>
            Under the NDPA, we must have a lawful basis for processing your
            personal data. We rely on the following:
          </p>
          <Bullets
            items={[
              <>
                <strong>To process and confirm your donation</strong>, keep a
                record of it, issue acknowledgements and meet financial and
                regulatory obligations &mdash; on the basis of{" "}
                <em>performance of a contract</em> and <em>compliance with a
                legal obligation</em>.
              </>,
              <>
                <strong>To send you our newsletter and updates</strong> &mdash; on
                the basis of your <em>consent</em>, which you give when you
                subscribe and can withdraw at any time.
              </>,
              <>
                <strong>To respond to your enquiries</strong> and follow up on
                volunteering, partnership or advocacy interests &mdash; on the
                basis of your <em>consent</em> and our <em>legitimate
                interest</em> in responding to you.
              </>,
              <>
                <strong>To operate, secure and improve our website</strong> and
                protect against fraud and abuse &mdash; on the basis of our{" "}
                <em>legitimate interest</em> in running our organisation safely.
              </>,
              <>
                <strong>To comply with the law</strong>, respond to lawful
                requests from public authorities, and keep proper records &mdash;
                on the basis of <em>compliance with a legal obligation</em>.
              </>,
            ]}
          />
          <p>
            We do not use your personal data for automated decision-making that
            produces legal or similarly significant effects on you.
          </p>
        </Section>

        {/* 5 */}
        <Section id="payments" title="5. Payment processing">
          <p>
            Online donations are processed by our third-party payment provider,{" "}
            <strong>GlobalPay</strong>. When you pay online you are taken to
            GlobalPay&rsquo;s secure checkout to enter your card or payment
            details.
          </p>
          <Bullets
            items={[
              "We do NOT collect or store your card number, CVV or bank login details. Those are handled directly by GlobalPay on their secure systems.",
              "We receive confirmation of whether a payment succeeded or failed, together with your donation reference and the details you entered on our donation form.",
              "GlobalPay processes your payment information as an independent party under its own privacy terms. We encourage you to review GlobalPay's privacy notice before paying.",
            ]}
          />
          <p>
            If you prefer not to pay online, you may use the bank-transfer details
            provided on our donation page.
          </p>
        </Section>

        {/* 6 */}
        <Section id="sharing" title="6. How we share your data">
          <p>
            We do not sell or rent your personal data. We share it only where
            necessary, and only with parties who are required to protect it. These
            may include:
          </p>
          <Bullets
            items={[
              <>
                <strong>Payment processor</strong> (GlobalPay) &mdash; to process
                your donation.
              </>,
              <>
                <strong>Technology and hosting providers</strong> &mdash; for
                example our website hosting and secure database provider, who
                store data on our behalf as <em>data processors</em> under
                written terms.
              </>,
              <>
                <strong>Email and newsletter providers</strong> &mdash; if and
                when engaged, to deliver communications you have asked for.
              </>,
              <>
                <strong>Professional advisers, auditors and regulators</strong>{" "}
                &mdash; where required for governance, accounting or legal
                compliance.
              </>,
              <>
                <strong>Law enforcement or public authorities</strong> &mdash;
                where we are legally required to disclose information.
              </>,
            ]}
          />
          <p>
            Where we use data processors, we require them to act only on our
            instructions and to keep your data secure and confidential.
          </p>
        </Section>

        {/* 7 */}
        <Section id="transfers" title="7. Cross-border transfers">
          <p>
            Some of our service providers (for example hosting and database
            services) may store or process personal data on servers located
            outside Nigeria. Where personal data is transferred outside Nigeria,
            we take steps to ensure it remains protected to a standard consistent
            with the NDPA &mdash; for example by relying on an adequate level of
            protection in the destination country, appropriate contractual
            safeguards, or another lawful basis for transfer permitted under the
            NDPA (such as your consent or the performance of a contract).
          </p>
        </Section>

        {/* 8 */}
        <Section id="retention" title="8. How long we keep your data">
          <p>
            We keep personal data only for as long as necessary for the purposes
            set out in this policy, and to meet legal, accounting and reporting
            obligations.
          </p>
          <Bullets
            items={[
              "Donation and financial records are kept for the period required by applicable Nigerian financial and tax record-keeping rules, and for audit and transparency purposes.",
              "Newsletter subscription data is kept until you unsubscribe or ask us to delete it.",
              "Contact and enquiry records are kept for as long as needed to deal with your enquiry and a reasonable period afterwards.",
            ]}
          />
          <p>
            When we no longer need your personal data, we securely delete or
            anonymise it.
          </p>
        </Section>

        {/* 9 */}
        <Section id="security" title="9. How we protect your data">
          <p>
            We put in place appropriate technical and organisational measures to
            protect your personal data against unauthorised access, loss, misuse
            or disclosure. These include transport encryption (HTTPS) for our
            website, restricted access to personal data on a need-to-know basis,
            use of reputable service providers, and not storing card or payment
            credentials ourselves. No method of transmission or storage is
            completely secure, but we work to protect your data and review our
            measures regularly.
          </p>
        </Section>

        {/* 10 */}
        <Section id="breach" title="10. Data breaches">
          <p>
            In the event of a personal data breach that is likely to result in a
            risk to your rights and freedoms, we will notify the Nigeria Data
            Protection Commission within the timeframe required under the NDPA
            (within 72 hours of becoming aware of it, where feasible). Where the
            breach is likely to result in a high risk to you, we will also inform
            you without undue delay.
          </p>
        </Section>

        {/* 11 */}
        <Section id="your-rights" title="11. Your rights">
          <p>
            Under the NDPA, and subject to certain conditions and exemptions, you
            have the right to:
          </p>
          <Bullets
            items={[
              <>
                <strong>Be informed</strong> about how we use your personal data
                (through this policy);
              </>,
              <>
                <strong>Access</strong> the personal data we hold about you;
              </>,
              <>
                <strong>Rectify</strong> inaccurate or incomplete data;
              </>,
              <>
                <strong>Erase</strong> your data (&ldquo;right to be
                forgotten&rdquo;) where there is no overriding reason for us to
                keep it;
              </>,
              <>
                <strong>Restrict</strong> or <strong>object to</strong> our
                processing of your data in certain circumstances;
              </>,
              <>
                <strong>Data portability</strong> &mdash; to receive certain data
                in a structured, commonly used format;
              </>,
              <>
                <strong>Withdraw consent</strong> at any time, where we rely on
                consent (for example, to unsubscribe from our newsletter). This
                does not affect processing carried out before you withdrew it;
              </>,
              <>
                <strong>Lodge a complaint</strong> with the NDPC (see below).
              </>,
            ]}
          />
          <p>
            To exercise any of these rights, contact us at{" "}
            <a
              href={`mailto:${DP_EMAIL}`}
              className="text-forest-700 underline underline-offset-2"
            >
              {DP_EMAIL}
            </a>
            . We will respond within the timeframe required by the NDPA. We may
            need to verify your identity before acting on your request. Exercising
            your rights is free of charge in most cases.
          </p>
        </Section>

        {/* 12 */}
        <Section id="vulnerable" title="12. Older adults & vulnerable persons">
          <p>
            Much of our work supports older adults and vulnerable people. We treat
            their personal data with particular care and handle it in line with
            this policy and our{" "}
            <Link
              href="/safeguarding-policy"
              className="text-forest-700 underline underline-offset-2"
            >
              Safeguarding Policy
            </Link>
            . Where a person we support is unable to act for themselves, we will
            work respectfully with their carer, family member or representative,
            while protecting the individual&rsquo;s dignity and privacy. This
            website is not directed at children, and we do not knowingly collect
            personal data from children without the consent of a parent or
            guardian.
          </p>
        </Section>

        {/* 13 */}
        <Section id="cookies" title="13. Cookies & analytics">
          <p>
            Our website uses only the cookies and similar technologies necessary
            to make the site work and keep it secure. If, in future, we use
            non-essential cookies (for example for analytics), we will ask for your
            consent first, in line with the GAID, and update this policy
            accordingly.
          </p>
        </Section>

        {/* 14 */}
        <Section id="links" title="14. Third-party links">
          <p>
            Our website and communications may contain links to other websites
            (for example our payment provider or social media pages). We are not
            responsible for the privacy practices of those third parties. We
            encourage you to read their privacy notices.
          </p>
        </Section>

        {/* 15 */}
        <Section id="changes" title="15. Changes to this policy">
          <p>
            We may update this policy from time to time to reflect changes in our
            practices or in the law. When we make material changes, we will update
            the &ldquo;Last updated&rdquo; date at the top of this page and, where
            appropriate, notify you. Please review this page periodically.
          </p>
        </Section>

        {/* 16 */}
        <Section id="contact" title="16. Contact us & complaints">
          <p>
            If you have any questions about this policy, or wish to exercise your
            rights, please contact us:
          </p>
          <Bullets
            items={[
              <>
                <strong>Email:</strong>{" "}
                <a
                  href={`mailto:${DP_EMAIL}`}
                  className="text-forest-700 underline underline-offset-2"
                >
                  {DP_EMAIL}
                </a>
              </>,
              <>
                <strong>Phone:</strong> {contact.phone}
              </>,
              <>
                <strong>Address:</strong> {contact.addressLine1},{" "}
                {contact.addressLine2}
              </>,
            ]}
          />
          <p>
            You also have the right to lodge a complaint with the Nigeria Data
            Protection Commission if you believe we have not handled your personal
            data properly. We would, however, appreciate the chance to address
            your concerns first, so please consider contacting us before you do.
          </p>
          <p>
            <strong>Nigeria Data Protection Commission (NDPC):</strong>{" "}
            <a
              href={NDPC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest-700 underline underline-offset-2"
            >
              {NDPC_URL.replace("https://", "")}
            </a>
          </p>
        </Section>
      </Container>
    </section>
  );
}
