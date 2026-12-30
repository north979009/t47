
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const sections = [
  {
    title: "Introduction",
    body: `This Privacy Policy describes the type of information we collect from you and/or that you may provide to us when you visit and/or use www.officialtrump47.com, any related websites, mobile applications and related services (individually or collectively, the “Website”).

“You”, “your” and “users” means you as a user of our Website. The Website is operated by Trump47 LLC (“we”, “our” or “us”).

By accessing the Website, you acknowledge this Privacy Policy and agree to be bound by its terms, the Website Terms and Conditions and any other terms or policies we post on the Website.

Where applicable law requires consent for the processing of personal data, we will seek your consent through a clear affirmative act before processing your personal data for the relevant purposes. Merely browsing the Website does not constitute consent where affirmative consent is legally required.

If there is anything you do not understand, please email your inquiry to support@officialtrump47.com. If at any time you do not agree to this Privacy Policy, please do not use the Website or provide us with Personal Information.

We reserve the right to change or update this Privacy Policy by posting changes or updates to the Website or, where appropriate, emailing you notice of the changes. Amendments will be posted at this URL and will be effective when posted. Your continued use of the Website following the posting of an amendment constitutes acceptance of the updated policy.`,
  },
  {
    title: "Your Security",
    body: `We strive to keep your Personal Information private and safe. We intend to use reasonable physical, electronic and administrative measures to maintain the security of Personal Information collected, including access controls, password protections and other safeguards designed to guard against unauthorized access.

Unfortunately, transmission of data over the Internet cannot be guaranteed to be 100% secure. While we will use reasonable means to protect information you transmit through the Website, any transmission of Personal Information is at your own risk.

We cannot guarantee that information will never be intercepted by third parties. We are not responsible for security incidents resulting from causes or events beyond our reasonable control, including your own acts or omissions, failures of third-party services, power failures, natural events, hacking, sabotage or other malicious activity.

No method of electronic storage or transmission is completely secure. We cannot guarantee absolute security.`,
  },
  {
    title: "Information We Collect",
    body: `We may collect information that identifies you as a person (“Personal Information”) in two ways: information you provide directly to us and information collected automatically when you use our Website.

Personal Information You Provide to Us

Depending on the features you use, the Personal Information you provide may include:

• Contact details, such as your name and email address.
• Login and account information.
• Account and purchase history.
• Cryptocurrency wallet addresses that you choose to provide.
• Transaction details and payment-related information associated with a purchase.
• Communications and information you provide when contacting us.
• Preferences that you choose to provide.

We collect Personal Information directly from you when you provide it to us. This may occur when you register for an account, submit a form, contact us, sign up for communications or use purchase-related features.

Payment information may be processed by third-party payment providers. We do not intend to collect or store your full payment-card details directly unless the Website expressly tells you otherwise.

We may collect additional information where this is disclosed to you at the point of collection or where you have provided the necessary consent.`,
  },
  {
    title: "Automated Information",
    body: `We may collect certain information automatically when you visit the Website (“Automated Information”), including:

• The IP address of the device you use to connect to the internet, which may provide approximate location information.
• Device identifiers and device characteristics.
• Browser characteristics and operating system.
• Language preferences.
• The website you visited before coming to our Website or the website through which you were referred.
• Information about actions taken on the Website.
• Dates and times of visits.
• Pages accessed and general usage information.

Our hosting, security and website service providers may process technical information and logs as part of providing and protecting the Website.

Most web browsers automatically accept cookies. You can configure your browser to refuse cookies or notify you when cookies are being used. However, refusing cookies may make certain Website features unavailable or difficult to use.

The Website may use essential cookies or similar technologies to support basic operation, security and, where implemented, account authentication. Analytics or advertising cookies should only be used where they have been implemented and any legally required consent has been obtained.`,
  },
  {
    title: "How We Use Your Personal Information",
    body: `We may use Personal Information, including information that has been de-identified or aggregated, for purposes such as:

• To provide, operate and maintain the Website.
• To create and manage user accounts.
• To process and communicate about requests or transactions.
• To communicate with you about account or service-related matters.
• To respond to questions, support requests and other communications.
• To protect the security of the Website and detect fraud, malicious activity or unauthorized access.
• To investigate and address violations of our Terms and Conditions.
• To understand how users interact with the Website and improve its functionality.
• To comply with legal or regulatory obligations.
• Where you have asked us to do so or provided the necessary consent.
• Where necessary to perform a contract with you.
• Where necessary for our legitimate interests, provided your rights do not override those interests.

We do not intend to use automated decision-making that produces legal or similarly significant effects on you unless we disclose this to you and have a lawful basis to do so.

Marketing communications will be sent where permitted by applicable law and, where required, with your consent. You may opt out of promotional communications at any time.`,
  },
  {
    title: "Sharing Personal Information with Third Parties",
    body: `We do not sell your Personal Information to third parties.

We may share Personal Information with service providers who help us operate, secure and maintain the Website or provide services requested by you. These providers may perform services such as:

• Website hosting and infrastructure.
• Database and account management.
• Authentication and security.
• Payment processing and transaction verification, if enabled.
• Email delivery and communications.
• Fraud prevention and technical support.
• Data storage and analysis.

Depending on which services are implemented, these providers may include hosting, database, payment and email service providers. They may process information only as necessary to provide their services to us and subject to applicable contractual and legal requirements.

We may also disclose Personal Information where required by law, in response to valid legal process, to cooperate with law enforcement, to protect our rights or property, to investigate suspected fraud or security issues, or to protect the safety of users or the public.

If Trump47 LLC undergoes a merger, acquisition, restructuring, financing or sale of all or part of its assets, Personal Information may be shared as part of that transaction, subject to applicable law.

We do not share Personal Information with third parties for their own direct marketing purposes unless we disclose this to you and obtain any consent required by applicable law.`,
  },
  {
    title: "Communications",
    body: `If you provide your email address when registering for an account, submitting a request or using the Website, we may use it to send communications related to your account, requests, transactions, security or the operation of the Services.

If we offer promotional email communications, you may opt out by using the unsubscribe instructions included in the communication or by contacting us at support@officialtrump47.com.

Opting out of promotional communications will not prevent us from sending essential service-related communications, such as account, security or transaction notices where those communications are necessary.`,
  },
  {
    title: "Third-Party Websites",
    body: `Our Website may contain links or references to websites operated by third parties. This does not mean that we endorse those websites or the goods or services they provide.

Third-party websites are independent from us, and we have no control over or responsibility for their information, products, services or activities. Their privacy practices may differ from ours.

If you provide Personal Information to a third-party website, you are subject to that website operator's privacy policy, not this Privacy Policy. Please review the privacy policy of any third-party website before providing Personal Information.

If you use a third-party website or application to access our Website or an account, your activities on that third-party service are governed by its own privacy practices.`,
  },
  {
    title: "Your Choices and Tracking Tools",
    body: `You can choose whether or not to provide Personal Information through the Website. Some information may be necessary to provide a particular feature or service. If you choose not to provide that information, we may not be able to provide the relevant feature or service.

Cookies

Cookies are small files transferred to your device that may contain information such as user preferences, identifiers and records of pages visited. Depending on the Website features implemented, cookies may be used to:

• Enable essential Website functions.
• Support account authentication.
• Remember user preferences.
• Improve Website performance and usability.
• Help protect against fraud and unauthorized activity.
• Measure Website usage where analytics tools are enabled.

Essential cookies are necessary for certain Website features to function. Other types of cookies, including analytics or advertising cookies, may be used only where implemented and where any legally required consent has been obtained.

You can manage or delete cookies through your browser settings. Disabling cookies may affect certain features.

Web Beacons and Pixels

Web beacons, pixel tags or similar technologies are small elements that may be used in webpages or emails to understand whether content has been viewed or interacted with. We will only use these technologies where they have been implemented and in accordance with applicable law.

Analytics

We may use analytics services to understand how visitors use the Website and to improve its functionality. The specific analytics providers and technologies used may change over time. Where required by law, we will obtain consent before using non-essential analytics technologies.

Advertising and Remarketing

We do not represent that third-party advertising or remarketing technologies are currently active on the Website. If we introduce these technologies, we will update this Privacy Policy and obtain any consent required by applicable law before using them.`,
  },
  {
    title: "Promotional Offers and Advertising",
    body: `If we send promotional email offers, you may opt out by following the unsubscribe instructions in the email or contacting us at support@officialtrump47.com.

Please allow a reasonable period for your preferences to take effect. Even after opting out of promotional messages, you may continue to receive essential service-related communications.

If advertising or remarketing features are introduced, we will provide information about the relevant technologies and any available choices or opt-out mechanisms in accordance with applicable law.`,
  },
  {
    title: "Disclosure for Legal Purposes",
    body: `We may disclose Personal Information where required by law, regulation, court order or other valid legal process.

We may also disclose information where we reasonably believe disclosure is necessary to investigate suspected fraud, security incidents, unlawful conduct, misuse of the Website, intellectual property infringement or other activity that may expose users or Trump47 LLC to harm or liability.`,
  },
  {
    title: "Information Provided on Behalf of Children",
    body: `The Website is not intended for persons under eighteen (18) years of age. We do not knowingly collect Personal Information from children under eighteen (18).

If we become aware that we have collected Personal Information from a person under eighteen (18), we will take reasonable steps to delete that information, subject to applicable law.

If you believe that a child has provided Personal Information to us, please contact us at support@officialtrump47.com.`,
  },
  {
    title: "Confidential Information",
    body: `Please do not send us confidential or proprietary information through email or other communications unless we specifically request it or it is necessary to provide a service.

Information you submit to us may be used to respond to your request, operate the Website, provide services or otherwise as described in this Privacy Policy and our Terms and Conditions.

Nothing in this section limits any privacy rights or protections that cannot legally be waived.`,
  },
  {
    title: "Privacy Rights",
    body: `Depending on your location and applicable law, you may have rights concerning your Personal Information. These may include the right to:

• Request information about the Personal Information we hold about you.
• Request access to a copy of your Personal Information.
• Request correction of inaccurate or incomplete information.
• Request deletion of Personal Information, subject to applicable exceptions.
• Object to or request restriction of certain processing.
• Withdraw consent where processing is based on consent.
• Request a portable copy of certain information.
• Opt out of certain marketing communications.
• Lodge a complaint with a relevant data protection authority.

To make a request, contact us at support@officialtrump47.com. We may need to verify your identity before responding. Only you or a person legally authorized to act on your behalf may submit certain requests.

We will consider and respond to requests in accordance with applicable law. Some information may need to be retained for legal, security, accounting or legitimate business purposes.`,
  },
  {
    title: "Additional Information for California Residents",
    body: `If you are a California resident, applicable California privacy laws may provide you with additional rights regarding Personal Information, subject to verification and legal exceptions.

Depending on the circumstances, these rights may include the right to know what categories of Personal Information are collected, the purposes for which information is used, the categories of sources and recipients, and the right to request access, correction or deletion.

You may also have rights relating to the sale or sharing of Personal Information, the use of sensitive Personal Information and freedom from unlawful discrimination for exercising privacy rights.

We do not represent that we sell Personal Information or share it for cross-context behavioral advertising. If our practices change, we will update this policy and provide any notices or choices required by applicable law.

To submit a privacy request, contact support@officialtrump47.com. We may need to verify your identity and authority before fulfilling a request.`,
  },
  {
    title: "Data Retention",
    body: `We retain Personal Information for as long as reasonably necessary to provide the Website and related services, maintain account and transaction records, protect the security of the Website, resolve disputes and comply with legal obligations.

The retention period may vary depending on the type of information and the purpose for which it was collected.

Where information is no longer needed, we will take reasonable steps to delete it, destroy it or de-identify it, subject to applicable legal and operational requirements.`,
  },
  {
    title: "International Data Transfers",
    body: `Your information may be processed or stored in countries other than the country in which you reside. Privacy and data protection laws in those countries may differ from those in your location.

Where applicable law requires safeguards for international transfers of Personal Information, we will take steps intended to provide the required level of protection.`,
  },
  {
    title: "Assignment",
    body: `We may assign or transfer this Privacy Policy and our rights or obligations under it to a successor in connection with a merger, acquisition, restructuring or transfer of all or part of our business, subject to applicable law.

Where required by law, we will provide notice of such a transfer.`,
  },
  {
    title: "Changes to This Privacy Policy",
    body: `We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.

You should review this page periodically to remain informed about our privacy practices. Where required by law, we will provide additional notice or obtain consent for material changes.`,
  },
  {
    title: "Contact",
    body: `If you have questions about this Privacy Policy, your Personal Information or the security of the Website, or wish to make a privacy request, please contact:

Trump47 LLC
Email: support@officialtrump47.com
Website: https://officialtrump47.com`,
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previousY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY < 40 || currentY < previousY) {
        setVisible(true);
      } else if (currentY > previousY) {
        setVisible(false);
        setMenuOpen(false);
      }

      previousY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-300 md:px-6 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="relative mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between rounded-full border border-[#070735]/10 bg-[#F5F5F3]/95 px-5 text-[#070735] shadow-xl shadow-black/10 backdrop-blur-xl md:px-8">
        <Link
          href="/"
          aria-label="Trump 47 home"
          className="shrink-0 text-2xl font-black tracking-tight"
        >
          <span>TRUMP</span>
          <span className="ml-2 text-[#C41220]">47</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <Link href="/" className="text-sm font-semibold transition-colors hover:text-[#C41220]">
            Home
          </Link>
          <Link href="/#about" className="text-sm font-semibold transition-colors hover:text-[#C41220]">
            About
          </Link>
          <Link href="/#buy" className="text-sm font-semibold transition-colors hover:text-[#C41220]">
            How to Buy
          </Link>
          <Link href="/#faq" className="text-sm font-semibold transition-colors hover:text-[#C41220]">
            FAQs
          </Link>
        </div>

        <Link
          href="/support"
          className="hidden min-h-[46px] items-center justify-center bg-[#C41220] px-6 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#A50F1A] lg:inline-flex"
        >
          Speak to Support
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center text-2xl lg:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-[82px] rounded-3xl border border-[#070735]/10 bg-[#F5F5F3] p-6 shadow-xl lg:hidden">
            <div className="flex flex-col gap-5">
              <Link href="/" onClick={() => setMenuOpen(false)} className="font-semibold">
                Home
              </Link>
              <Link href="/#about" onClick={() => setMenuOpen(false)} className="font-semibold">
                About
              </Link>
              <Link href="/#buy" onClick={() => setMenuOpen(false)} className="font-semibold">
                How to Buy
              </Link>
              <Link href="/#faq" onClick={() => setMenuOpen(false)} className="font-semibold">
                FAQs
              </Link>
              <Link
                href="/support"
                onClick={() => setMenuOpen(false)}
                className="bg-[#C41220] px-5 py-4 text-center text-sm font-bold uppercase text-white"
              >
                Speak to Support
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F3] text-[#070735]">
      <Navbar />

      <div className="mx-auto max-w-[1100px] px-5 pb-20 pt-36 md:px-10 md:pt-40">
        <header className="mb-16 border-b border-[#070735]/15 pb-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#C41220]">
            Trump47 LLC / Legal
          </p>

          <h1 className="text-5xl font-black uppercase leading-none tracking-tight md:text-7xl">
            Privacy <span className="text-[#C41220]">Policy.</span>
          </h1>

          <p className="mt-6 text-sm text-[#070735]/50">
            Last updated: December 17, 2026
          </p>
        </header>

        <div className="grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
          <aside className="hidden md:block">
            <p className="sticky top-32 text-xs font-bold uppercase leading-6 tracking-[0.2em] text-[#070735]/40">
              Trump47 LLC
              <span className="mt-2 block font-normal tracking-normal">
                Privacy and data information
              </span>
            </p>
          </aside>

          <div className="space-y-12">
            {sections.map((section, index) => (
              <section key={section.title}>
                <div className="mb-5 flex items-start gap-4">
                  <span className="mt-1 text-xs font-bold tabular-nums text-[#C41220]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-black uppercase tracking-tight md:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <div className="whitespace-pre-line pl-8 text-[15px] leading-8 text-[#070735]/70">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer className="mt-20 border-t border-[#070735]/15 pt-8 text-sm text-[#070735]/45">
          © {new Date().getFullYear()} Trump47 LLC. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
