
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const sections = [
  {
    title: "Introduction and Agreement",
    body: `The website located at www.officialtrump47.com (the “Website”) is the intellectual property of Trump47 LLC (hereinafter collectively referred to as “we”, “our” or “us”).

These Terms and Conditions incorporate by reference our Privacy Policy, any rules, terms, guidelines or other conditions posted on the Website, and any applicable operating rules, policies, schedules and other terms and conditions or documents that may be published from time to time (collectively, the “Terms and Conditions” or this “Agreement”).

Our Website, together with any content, functionality and services offered on or through it, including all existing and updated or new content, features, functionalities, materials and social media pages, shall be collectively referred to as the “Services”.

These Terms and Conditions explain the terms by which you may access and use the Services. Please review them carefully before accessing the Website or any Services. If you do not agree to these Terms and Conditions in their entirety, you should not use the Website or Services.`,
  },
  {
    title: "Important Disclaimers",
    body: `THIS AGREEMENT CONTAINS DISCLAIMERS OF WARRANTIES, LIMITATIONS OF LIABILITY AND OTHER TERMS THAT MAY LIMIT YOUR LEGAL RIGHTS. PLEASE READ IT CAREFULLY.

You agree to these Terms and Conditions when you access or use the Website, view its content, use any links to third-party resources, submit information through forms, contact us, or otherwise use the Services.

Digital assets and cryptocurrencies involve substantial risk. Their prices can be volatile, and you may lose some or all of the value of any amount you spend. We do not promise or guarantee that any digital asset will increase in value or maintain the value at which it was acquired.

No information or content made available through the Services should be considered financial, investment, legal or tax advice, or a recommendation to buy, hold or sell any digital asset. You are responsible for independently evaluating the risks and obtaining professional advice where appropriate.

No governmental authority has passed upon or endorsed the merits of the Services or any digital asset referenced on the Website unless we expressly state otherwise and provide supporting information.

You are responsible for ensuring that your access to and use of the Services, and any purchase, transfer or sale of digital assets, complies with the laws and regulations applicable to you.`,
  },
  {
    title: "Company Interests and Disclosures",
    body: `Trump47 LLC and its affiliates, managers, members and service providers may have financial or other interests in digital assets referenced by the Services. Such interests may conflict with the interests of users or holders.

Promotional, marketing, community-building or other activities may affect the market price of a digital asset positively or negatively. No promotional activity, content or communication made by or on behalf of Trump47 LLC should be interpreted as a recommendation to acquire, hold or sell a digital asset.

You should not acquire or hold any digital asset in reliance on promotional activity or assume that such activity will maintain any particular price level.

Any material announcements concerning the Services will be published through the Website or other official channels that we identify on the Website. You are responsible for reviewing those channels for relevant updates.`,
  },
  {
    title: "Eligibility and Requirements",
    body: `The Services are available only to individuals who can enter into legally binding contracts under applicable law and who are eligible under these Terms and Conditions.

The Services are not intended for use by individuals under eighteen (18) years of age, or the applicable age of majority if greater in their jurisdiction. If you are under the applicable age of majority or are otherwise unable to enter into legally binding contracts, you do not have permission to use or access the Services.

If you access the Services on behalf of an entity, you represent that the entity is duly organized, validly existing and authorized to enter into this Agreement.

You represent and warrant that your access to and use of the Services will not violate applicable sanctions, export-control, anti-money-laundering or other applicable laws. We reserve the right to restrict, suspend or terminate access if we reasonably believe that your use may expose us to legal, regulatory or compliance risk.`,
  },
  {
    title: "Prohibited Access",
    body: `You must not access or use the Services in a manner that violates applicable law, infringes another person's rights, interferes with the Website's operation, or attempts to compromise its security.

You must not use automated means to disrupt the Services, introduce malicious code, obtain unauthorized access, or scrape or extract Website content systematically without our prior written permission.

We may restrict, suspend or terminate access where we reasonably believe that a user has breached these Terms and Conditions or created a security, legal or operational risk.`,
  },
  {
    title: "Modification and Registration",
    body: `We reserve the right to amend these Terms and Conditions or modify the Services from time to time. Updated Terms and Conditions will be posted on the Website. Your continued use of the Services following publication of an amendment constitutes acceptance of the updated Terms and Conditions.

You may be required to submit a registration form or provide information to use certain Services. You agree to provide accurate and complete information and to update it when necessary to maintain its accuracy. We reserve the right to deny access to the Services where permitted by law.`,
  },
  {
    title: "Wallet, Cryptocurrency and Technology Requirements",
    body: `You are responsible, at your own cost and expense, for obtaining and maintaining the devices, software, internet connection and other equipment necessary to access the Services.

If a Service requires a cryptocurrency wallet, you are responsible for maintaining a compatible wallet and safeguarding your wallet credentials, private keys and recovery phrases. Never disclose your private keys or recovery phrase to anyone claiming to represent Trump47 LLC.

You are responsible for ensuring that any wallet address you provide is accurate and compatible with the relevant network. Transactions submitted to a blockchain may be irreversible. We cannot reverse a transaction sent to an incorrect address or recover assets lost through your failure to secure your wallet.

You assume the risks associated with internet-based blockchain networks, including hardware, software and connectivity failures, malicious software, unauthorized access, network congestion, protocol changes and other technical risks. Cryptographic assets and blockchain technology are relatively new, and their regulatory treatment may change.

Network, wallet, exchange and transaction fees may apply. You are responsible for those charges.`,
  },
  {
    title: "Digital Assets and Transactions",
    body: `The price of digital assets may be extremely volatile. You may experience substantial losses in connection with a purchase, transfer, trade or sale. We make no promise or guarantee that any digital asset will increase in value or maintain the same value as the amount you paid.

No information or content made available through the Services is financial, investment, legal or tax advice, or an invitation or recommendation to enter into an investment transaction. You acknowledge that you have not relied on Website content as a substitute for your own independent assessment.

You are solely responsible for determining whether your purchase, transfer or sale of digital assets and your use of cryptocurrency comply with the laws and regulations applicable to you.

Where a transaction is completed on a blockchain, it may be final and irreversible. Refunds, cancellations and transaction corrections may not be possible once a transaction has been broadcast or confirmed. Any refund rights that cannot legally be excluded remain unaffected.

You are solely responsible for reporting and paying taxes applicable to your use of the Services or any purchase, transfer or sale of digital assets.

IMPORTANT: The Website currently displays information about the project. Unless and until the relevant payment and token-delivery systems are implemented and expressly activated, the Website does not accept live cryptocurrency payments or promise token delivery. Any future purchase process will be subject to the terms displayed at the time it is enabled.`,
  },
  {
    title: "Items and Website Content",
    body: `We do not warrant that descriptions, images or other information displayed on the Website are accurate, complete, reliable, current or error-free. Images and colors may appear differently depending on your device and display settings.

We do not control content provided by third parties. Third-party providers are responsible for the accuracy, completeness, appropriateness, safety and usefulness of their content. Publication of third-party content does not constitute our endorsement of the provider, its products or its services.

We do not undertake to verify or fact-check all statements made by third-party providers. To the fullest extent permitted by law, we are not responsible for third-party content or information.`,
  },
  {
    title: "Compliance with Laws and Standards of Conduct",
    body: `You agree to comply with all laws, rules and regulations applicable to your use of the Website and Services, including laws and regulations concerning digital assets, cryptocurrency, blockchain technology, sanctions, export controls, anti-money laundering and consumer protection.

You must not use the Services for unlawful purposes, fraud, deception, harassment, infringement of intellectual property rights, or any activity that could harm another person or the operation of the Website.

You must not offer, promise, authorize or provide anything of value to a public official, employee, political party, candidate or private individual for an improper purpose, including influencing an official decision or securing an improper advantage.`,
  },
  {
    title: "License Grant",
    body: `Subject to these Terms and Conditions, we grant you a non-exclusive, non-transferable, revocable and limited license to access and use the Services and materials made available through the Website solely for your personal, non-commercial use, unless we expressly authorize another use in writing.

You may not reproduce, copy, emulate, clone, rent, lease, sell, modify, decompile, disassemble, reverse engineer or transfer Website materials or any portion of them. You may not create derivative works, exploit the materials for unauthorized commercial purposes, or systematically retrieve Website content through scraping or automated data extraction without our prior written permission.

We reserve all rights not expressly granted in these Terms and Conditions.`,
  },
  {
    title: "Proprietary Rights",
    body: `All materials on the Website are owned by or licensed to Trump47 LLC and are protected by applicable copyright, trademark and other intellectual property laws.

Except as expressly permitted in these Terms and Conditions or authorized by us in writing, no material may be reproduced, distributed, published, uploaded, publicly displayed, altered, transmitted or used for commercial purposes.

Nothing in these Terms and Conditions grants you any rights or license to patents, copyrights, trade secrets, rights of publicity or trademarks belonging to us or any third party.`,
  },
  {
    title: "Indemnification",
    body: `To the fullest extent permitted by applicable law, you agree to indemnify and hold harmless Trump47 LLC, its affiliates, managers, members, employees, contractors and service providers from and against claims, expenses, damages, suits, costs, demands and judgments, including reasonable attorneys' fees, arising out of or relating to your use of the Services, your breach of these Terms and Conditions, your violation of applicable law, a dispute between you and another user or third party, or your infringement of another person's rights.

This section does not apply to the extent that a claim results from our own conduct where applicable law does not permit indemnification.`,
  },
  {
    title: "Disclaimer of Warranties",
    body: `THE SERVICES AND ALL MATERIALS ARE PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW.

WE DISCLAIM ALL WARRANTIES, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, AVAILABILITY, ACCURACY AND RELIABILITY.

WE DO NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED, TIMELY, SECURE OR ERROR-FREE; THAT DEFECTS WILL BE CORRECTED; THAT THE WEBSITE WILL BE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS; OR THAT THE SERVICES WILL RESULT IN ANY PARTICULAR FINANCIAL OUTCOME.

NO ADVICE OR INFORMATION, WHETHER ORAL OR WRITTEN, OBTAINED FROM US OR THROUGH THE SERVICES CREATES A WARRANTY NOT EXPRESSLY STATED IN THESE TERMS AND CONDITIONS.

Digital assets and blockchain technology involve risks, including price volatility, network disruptions, software vulnerabilities, malicious activity, regulatory changes and the possible loss of access to assets. You assume the risks associated with your use of such technologies.`,
  },
  {
    title: "Limitation of Liability",
    body: `TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, TRUMP47 LLC SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, GOODWILL, USE, DATA OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR RELATING TO YOUR USE OF OR INABILITY TO USE THE SERVICES.

THIS LIMITATION APPLIES TO CLAIMS ARISING FROM WEBSITE ACCESS, DIGITAL ASSET TRANSACTIONS, THIRD-PARTY SERVICES, UNAUTHORIZED ACCESS TO INFORMATION, BLOCKCHAIN NETWORKS, CRYPTOCURRENCY WALLETS, TECHNICAL FAILURES OR ANY OTHER MATTER RELATING TO THE SERVICES.

NOTHING IN THESE TERMS AND CONDITIONS EXCLUDES OR LIMITS LIABILITY THAT CANNOT LAWFULLY BE EXCLUDED OR LIMITED. YOUR STATUTORY RIGHTS, WHERE APPLICABLE, ARE NOT AFFECTED.`,
  },
  {
    title: "Third-Party Websites and Platforms",
    body: `The Services may contain links to third-party websites, social media platforms, wallets, exchanges or other resources. We do not control or endorse those third parties and are not responsible for their terms, privacy policies, content, products, services, security or operations.

Your use of third-party websites and platforms is at your own risk and is subject to their terms and policies. You should review those terms before using the relevant service.

We are not responsible for losses resulting from third-party platform outages, security incidents, listing or delisting decisions, trading restrictions, fees or other actions taken by third parties.`,
  },
  {
    title: "Privacy Policy",
    body: `All information and materials that you submit through or in association with the Services are subject to our Privacy Policy, which is incorporated into these Terms and Conditions by reference.

For a copy of the Privacy Policy, visit www.officialtrump47.com/privacy.`,
  },
  {
    title: "Disputes and Governing Law",
    body: `These Terms and Conditions and any dispute arising out of or relating to them shall be interpreted in accordance with applicable law.

The original reference terms contained specific Delaware governing-law and JAMS arbitration provisions. Those provisions have not been carried over as binding terms for Trump47 LLC because the company's jurisdiction, chosen governing law and dispute-resolution arrangements have not been confirmed. These matters should be completed following legal review.`,
  },
  {
    title: "Miscellaneous",
    body: `If any part of these Terms and Conditions is held invalid or unenforceable, that part shall be interpreted consistently with applicable law and the remaining provisions shall remain in effect.

These Terms and Conditions govern your use of the Services. Any failure to enforce a provision shall not be treated as a waiver of that provision or the right to enforce it later.

Nothing in these Terms and Conditions creates an agency, partnership, joint venture or employment relationship between you and Trump47 LLC.`,
  },
  {
    title: "Contact Us",
    body: `If you have any questions about these Terms and Conditions or the Services, please contact us at support@officialtrump47.com.`,
  },
];

function TermsNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previousScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      setVisible(currentScroll < 80 || currentScroll < previousScroll);
      previousScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 bg-[#070735] text-white transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="text-2xl font-black tracking-tight">
          TRUMP47
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <Link href="/" className="text-sm text-white/75 transition hover:text-white">
            Home
          </Link>

          <Link href="/#about" className="text-sm text-white/75 transition hover:text-white">
            About
          </Link>

          <Link href="/#buy" className="text-sm text-white/75 transition hover:text-white">
            How to Buy
          </Link>

          <Link href="/#faq" className="text-sm text-white/75 transition hover:text-white">
            FAQs
          </Link>

          <Link
            href="/support"
            className="bg-[#C41220] px-5 py-3 text-xs font-bold uppercase tracking-wide transition hover:bg-[#A50F1A]"
          >
            Speak to Support
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-sm font-bold uppercase tracking-wider md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#070735] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link href="/#about" onClick={() => setMenuOpen(false)}>
              About
            </Link>

            <Link href="/#buy" onClick={() => setMenuOpen(false)}>
              How to Buy
            </Link>

            <Link href="/#faq" onClick={() => setMenuOpen(false)}>
              FAQs
            </Link>

            <Link
              href="/support"
              onClick={() => setMenuOpen(false)}
              className="bg-[#C41220] px-5 py-4 text-center text-sm font-bold uppercase"
            >
              Speak to Support
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F3] text-[#070735]">
      <TermsNavbar />

      <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-36 sm:px-10">
        <header className="mb-16 border-b border-[#070735]/15 pb-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#C41220]">
            Trump47 LLC
          </p>

          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[1.02] tracking-tight md:text-7xl">
            Terms and
            <span className="block text-[#C41220]">Conditions.</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-[#070735]/50">
            <span>Legal Information</span>
            <span className="h-1 w-1 rounded-full bg-[#C41220]" />
            <span>Last updated: December 17, 2026</span>
          </div>
        </header>

        <div className="grid gap-14 lg:grid-cols-[220px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <div className="sticky top-28 border-l-2 border-[#C41220] pl-5">
              <p className="text-xs font-black uppercase tracking-[0.2em]">
                Trump47 LLC
              </p>

              <p className="mt-3 text-sm leading-6 text-[#070735]/55">
                Terms governing access to and use of our website and services.
              </p>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="space-y-12">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  className="border-b border-[#070735]/10 pb-10 last:border-0"
                >
                  <div className="mb-5 flex items-start gap-5">
                    <span className="pt-1 text-xs font-bold tabular-nums text-[#C41220]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-xl font-black uppercase leading-tight tracking-tight md:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="whitespace-pre-line pl-10 text-[14px] leading-8 text-[#070735]/70 md:text-[15px]">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-[#070735]/15 pt-8">
          <div className="flex flex-col justify-between gap-5 text-xs text-[#070735]/50 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} Trump47 LLC. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-6 font-semibold uppercase tracking-wider">
              <Link href="/privacy" className="transition hover:text-[#C41220]">
                Privacy Policy
              </Link>

              <Link href="/support" className="transition hover:text-[#C41220]">
                Support
              </Link>

              <Link href="/" className="transition hover:text-[#C41220]">
                Home
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
