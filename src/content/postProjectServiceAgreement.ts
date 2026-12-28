// content/postProjectServiceAgreement.ts
// ALTAVENTURES Post-Project Service Agreement: full text as supplied by the
// operator (ALTAVENTURES_Post_Project_Service_Agreement.docx), reproduced
// verbatim. This is a general, boilerplate post-project service agreement
// referenced from the public proposal-signing flow (ProposalPage.tsx) --
// distinct from a project's own approved proposal, and distinct from any
// per-client signed legal document. It is displayed read-only on its own
// page (PostProjectServiceAgreementPage.tsx); there is no signing step on
// that page itself -- acceptance happens via the checkbox on the proposal
// page that links to it.
//
// Reuses the same WsaBlock/WsaSection shape already established by
// content/wsa.ts / content/wsa-pro.ts, per this project's own convention,
// rather than inventing a fourth document model.
//
// Section XVIII (Webmail Service Terms, Acceptable Use, and Resource
// Allocation) added [2026-12-28] per the operator's exact supplied text,
// reproduced verbatim with its 10 numbered sub-parts rendered as "sh"
// sub-headings within the one Roman-numeral section, matching the
// closing "Electronic Agreement and Acceptance" section's own
// positioning -- the new section was inserted before it (renumbered
// XVII -> XIX) so the document still ends on its acceptance clause.

import { type WsaBlock, type WsaSection } from "./wsa";

export type { WsaBlock, WsaSection };

const p = (text: string): WsaBlock => ({ kind: "p", text });
const sh = (text: string): WsaBlock => ({ kind: "sh", text });
const ul = (items: string[]): WsaBlock => ({ kind: "ul", items });

export const POST_PROJECT_SERVICE_AGREEMENT: {
  title: string;
  subtitle: string;
  entity: string;
  intro: WsaBlock[];
  sections: WsaSection[];
} = {
  title: "Post-Project Service Agreement",
  subtitle: "Website, Web Application, and Digital Systems Services",
  entity: "ALTAVENTURES Business Development Services",
  intro: [
    p(
      'This Service Agreement (the "Agreement") is entered into by ALTAVENTURES Business Development Services ("ALTAVENTURES" or the "Service Provider") and the client identified in the approved project proposal (the "Client"). It is provided for electronic signing after development and project handover and governs the post-project service relationship.'
    ),
  ],
  sections: [
    {
      heading: "I. Agreement Overview and Parties",
      blocks: [
        p(
          "The parties are ALTAVENTURES Business Development Services and the Client identified in the corresponding approved proposal. The proposal identifies the project, deliverables, package, service inclusions, and applicable commercial arrangements. This Agreement sets out the general terms applying after project completion."
        ),
        p(
          "The approved proposal and any written, mutually accepted amendments are incorporated by reference. If a project-specific proposal term expressly conflicts with this Agreement, the proposal controls only for that project and only to the extent of the conflict."
        ),
      ],
    },
    {
      heading: "II. Completed Project Description",
      blocks: [
        p(
          "The covered website, web application, or digital system is the project described in the approved proposal. Its name, primary domain or URL, package, and relevant project details should be recorded in the proposal or handover record. ALTAVENTURES' continuing obligations are limited to services expressly included in the proposal and this Agreement."
        ),
      ],
    },
    {
      heading: "III. Delivered Services and Project Scope",
      blocks: [
        p(
          "The deliverables and features covered are those expressly identified in the approved proposal and confirmed in the handover record. The proposal is the primary reference for project-specific inclusions, support, maintenance, hosting, backups, and renewal arrangements."
        ),
        p(
          "Any feature, integration, content change, redesign, additional page, new workflow, migration, third-party subscription, or other work not expressly included is excluded. Additional work may be assessed and quoted separately and will proceed only after the Client's written approval."
        ),
      ],
    },
    {
      heading: "IV. Client Acceptance and Handover",
      blocks: [
        p(
          "The project is considered complete upon the earliest of: (a) the Client's written or electronic acceptance; (b) ALTAVENTURES' handover of the completed deliverables and applicable administrative credentials; or (c) fourteen (14) calendar days after ALTAVENTURES notifies the Client that the deliverables are ready for review, if the Client has not provided written notice identifying specific issues or requested in-scope revisions."
        ),
        p(
          "The Client must provide clear review comments identifying the affected page, function, or process and describing the issue. Acceptance does not require ALTAVENTURES to perform work outside the approved scope. The Client is responsible for securing credentials after handover and restricting access to authorized persons."
        ),
      ],
    },
    {
      heading: "V. Warranty and Bug Fixing",
      blocks: [
        p(
          "ALTAVENTURES provides a ninety (90) calendar-day bug-fixing warranty beginning on the date of Client acceptance and handover under Section IV. During this period, ALTAVENTURES will use reasonable efforts to correct reproducible defects attributable to its implementation that cause the project to materially fail to operate in accordance with the approved proposal."
        ),
        p("The warranty covers bug fixing only. It excludes:"),
        ul([
          "new features, enhancements, additional pages, or changed business requirements;",
          "design revisions, content changes, or preferences that are not caused by a covered defect;",
          "issues caused by the Client, its users, or another developer modifying the project or configuration;",
          "misuse, unsupported devices or software, compromised credentials, or failure to follow supplied instructions;",
          "outages, changes, discontinuation, or failures of third-party platforms, APIs, hosting providers, registrars, or other services outside ALTAVENTURES' reasonable control; and",
          "issues arising from inaccurate, incomplete, unlawful, or subsequently changed Client-provided content or data.",
        ]),
        p(
          "Requests outside warranty coverage may be separately assessed and quoted. The Client should report suspected defects through the support channel identified in the proposal, with enough detail to reproduce the issue. The warranty is not a promise that the project will be free from every error or interruption."
        ),
      ],
    },
    {
      heading: "VI. Hosting, Domain, and Infrastructure",
      blocks: [
        p(
          "Unless the proposal states otherwise, the Client acknowledges that the website or system may be hosted within ALTAVENTURES' shared infrastructure. ALTAVENTURES will allocate reasonable resources intended to support normal operation, taking account of the selected package and ordinary usage."
        ),
        p(
          "If usage, traffic, storage, processing, security requirements, or other technical demands materially exceed the resources reasonably available, ALTAVENTURES may notify the Client and recommend an upgrade, optimization, or migration. Additional fees or service changes require the Client's approval before implementation, except temporary protective action reasonably necessary to address an immediate security or operational risk."
        ),
        p(
          "Dedicated or independent hosting may be arranged under a separate quotation. The Client is responsible for applicable third-party subscription, usage, licensing, and provider charges, as well as separately quoted ALTAVENTURES setup or maintenance fees."
        ),
        p(
          "Where domain management is included, the domain will be managed by ALTAVENTURES in accordance with the proposal. Registration and renewal arrangements, charges, and responsibilities follow the proposal. The Client must provide accurate registrant/contact information and promptly notify ALTAVENTURES of changes."
        ),
        p(
          "A domain transfer may be requested by the Client. Transfers are subject to registry and registrar rules, verification requirements, outstanding fees, and transfer restrictions. The proposal's stated transfer timing is 70 days from ALTAVENTURES' registration of the domain, subject to those external rules and restrictions. The Client must cooperate with required authorization steps."
        ),
      ],
    },
    {
      heading: "VII. Technical Support and Maintenance",
      blocks: [
        p(
          "Support and maintenance, if included, are limited to the inclusions expressly described in the proposal. The proposal should identify the support channel, coverage, response expectations, and package-specific limitations."
        ),
        p(
          "Unless expressly included, support does not mean unlimited on-demand development, continuous monitoring, guaranteed response or resolution times, content management, redesign, new functionality, third-party account administration, or emergency response outside stated coverage. Additional work may be separately quoted."
        ),
      ],
    },
    {
      heading: "VIII. Client Responsibilities",
      blocks: [
        p("The Client agrees to:"),
        ul([
          "provide accurate, complete, lawful, and up-to-date content, data, instructions, and contact information;",
          "ensure it owns or has permission to use all materials it supplies;",
          "use the website or system lawfully and in accordance with applicable laws, third-party terms, and the agreed purpose;",
          "protect passwords, access tokens, and administrator credentials and promptly report suspected compromise;",
          "make timely decisions, provide approvals, and respond to reasonable service requests;",
          "pay applicable renewal and third-party charges in accordance with the proposal and provider deadlines; and",
          "maintain copies of important business records and data where appropriate, particularly where backups are not included.",
        ]),
        p(
          "The Client is responsible for its business operations, products, services, transactions, customer communications, regulatory compliance, and the accuracy and legality of information published through its website or system."
        ),
      ],
    },
    {
      heading: "IX. Intellectual Property, Privacy, Confidentiality, and Data Security",
      blocks: [
        p(
          "The Client retains ownership of materials it supplies, including its business name, logos, text, photographs, and data, subject to third-party rights. The Client permits ALTAVENTURES to use those materials only as reasonably necessary to provide the agreed services."
        ),
        p(
          "Upon full payment of all amounts due for the relevant project, the Client may use the project-specific deliverables created for it for its business purposes, subject to third-party licenses and applicable platform terms. ALTAVENTURES retains ownership of pre-existing materials, reusable code, templates, libraries, methods, tools, know-how, and general-purpose components. No ownership of third-party software, services, or materials is transferred."
        ),
        p(
          "Each party will use reasonable care to protect confidential information received from the other and use it only for purposes connected with the project or services. Confidential information excludes information publicly available without breach, already lawfully known, independently developed, or lawfully received from another source without confidentiality obligations."
        ),
        p(
          "Both parties will exercise reasonable care and diligence to protect personal data and other information handled in connection with the service. The Client remains responsible for determining the lawful purposes and means of its business data processing, the content it collects, notices and consents it must provide, and access permissions of its personnel. ALTAVENTURES will handle entrusted data as reasonably necessary to provide the agreed services and in accordance with applicable law and any separately agreed data-processing terms. Neither party guarantees that an online system is immune from all incidents."
        ),
      ],
    },
    {
      heading: "X. Backups and Data Recovery",
      blocks: [
        p(
          "Backup services, frequency, retention, and restoration assistance are included only where stated in the proposal. Where backups are not expressly included, the Client is responsible for maintaining appropriate independent copies of important data and content. Included backups are a recovery measure, not a guarantee that every item can always be restored. Restoration beyond included service may be separately quoted."
        ),
      ],
    },
    {
      heading: "XI. Service Term and Renewal",
      blocks: [
        p(
          "The initial service term is one (1) year beginning on the date the Client signs or approves the project proposal, unless the proposal expressly specifies a different commencement date. This Agreement may be electronically signed after project completion and handover; signing records and governs the post-project relationship and does not reset the service commencement date."
        ),
        p(
          "After the initial term, service may be renewed in successive one-year periods under the renewal terms and fees stated in the proposal or a subsequent written renewal notice accepted by the Client. The Client must pay applicable renewal fees by the stated due date to avoid interruption. Changes in renewal pricing or scope must be communicated before taking effect."
        ),
        p(
          "If the Client does not renew or pay required renewal charges, ALTAVENTURES may suspend or discontinue the relevant hosting, domain management, or support after reasonable notice, subject to applicable law and provider/registry requirements. The Client should arrange export or transfer of data and domain management before service expiry."
        ),
      ],
    },
    {
      heading: "XII. Service Limitations and Exclusions",
      blocks: [
        p("Unless expressly stated in the proposal or a written amendment, the following are not included:"),
        ul([
          "new features, functionality, integrations, redesigns, or development after completion;",
          "guarantees of SEO rankings, search visibility, traffic, leads, sales, revenue, or business performance;",
          "third-party subscription fees, transaction fees, licenses, or provider charges;",
          "unlimited revisions, content updates, data entry, or technical support;",
          "independent hosting, infrastructure, or security services beyond the selected package;",
          "legal, tax, accounting, regulatory, or industry-specific compliance advice; and",
          "services or deliverables not expressly identified in the approved proposal or a written amendment.",
        ]),
        p(
          "The project may depend on third-party providers and internet services. ALTAVENTURES is not responsible for interruptions or changes caused by providers outside its reasonable control, but will use reasonable efforts to communicate material service impacts where practicable."
        ),
      ],
    },
    {
      heading: "XIII. Suspension and Termination",
      blocks: [
        p(
          "ALTAVENTURES may suspend affected services where it reasonably determines that the Client's or its users' use involves illegal, fraudulent, unauthorized, abusive, or unethical activity; creates a material security or operational risk; violates this Agreement or applicable third-party terms; or may expose ALTAVENTURES, its infrastructure, or other clients to material harm. Where practicable, ALTAVENTURES will give notice and an opportunity to remedy. Immediate temporary suspension may be used where reasonably necessary to address urgent risk or a legal requirement."
        ),
        p(
          "Either party may terminate the ongoing service relationship for a material breach by the other party if it is not remedied within thirty (30) calendar days after written notice, where capable of remedy. Termination may take effect sooner where required by law or where the breach cannot reasonably be remedied."
        ),
        p(
          "Upon expiry or termination, the Client remains responsible for obligations accrued up to the effective date. The parties will reasonably cooperate on return or export of Client-provided data that remains available, subject to payment of undisputed outstanding amounts, technical feasibility, third-party restrictions, and applicable law. Migration, transfer, or extraction assistance not included in the proposal may be separately quoted. ALTAVENTURES may delete or de-identify remaining Client data after a reasonable period, subject to legal retention duties and any agreed retention period."
        ),
        p(
          "ALTAVENTURES maintains a zero-tolerance approach to activity that materially risks its business, reputation, infrastructure, personnel, or other clients. This principle will be applied consistently with this Agreement and applicable law."
        ),
      ],
    },
    {
      heading: "XIV. Limitation of Liability",
      blocks: [
        p(
          "ALTAVENTURES acts as an independent service provider. Unless expressly agreed in a separate written instrument, ALTAVENTURES is not a shareholder, partner, director, employee, agent, or stakeholder in the Client's organization and does not participate in or control the Client's business decisions or operations."
        ),
        p(
          "To the extent permitted by law, ALTAVENTURES will not be liable for indirect, incidental, special, punitive, or consequential losses, including loss of profit, revenue, anticipated savings, business opportunity, goodwill, or data, arising from use or inability to use the project. This exclusion does not apply where such limitation is prohibited by law."
        ),
        p(
          "To the extent permitted by law, ALTAVENTURES' aggregate liability arising out of or in connection with the services will not exceed the fees actually paid to ALTAVENTURES for the affected service during the twelve (12) months immediately preceding the event giving rise to the claim. This does not exclude or restrict liability that cannot lawfully be excluded or limited, including liability arising from fraud or willful misconduct where applicable."
        ),
        p(
          "The Client is responsible for the legality and accuracy of its business content, products, services, transactions, and instructions, and for claims arising from its own operations or misuse of the project. Nothing makes the Client responsible for ALTAVENTURES' own obligations under applicable law."
        ),
      ],
    },
    {
      heading: "XV. Dispute Resolution and Governing Law",
      blocks: [
        p(
          "The parties will first attempt in good faith to resolve disputes through direct discussion and exchange of relevant information. If unresolved, either party may pursue remedies available under the laws of the Republic of the Philippines. This Agreement is governed by Philippine law, without prejudice to mandatory rules."
        ),
      ],
    },
    {
      heading: "XVI. General Provisions",
      blocks: [
        ul([
          "Entire agreement. This Agreement, the approved proposal, and written amendments or incorporated schedules form the entire agreement concerning post-project services.",
          "Amendments. Any amendment must be recorded in writing and accepted by both parties, including electronically.",
          "No waiver. Failure or delay in enforcing a provision does not waive the right to enforce it later.",
          "Severability. If a provision is invalid or unenforceable, the remaining provisions continue to apply to the extent lawful.",
          "Independent contractor. The parties are independent contracting parties. Nothing creates a partnership, joint venture, employment, fiduciary, or agency relationship.",
          "Assignment. Neither party may assign this Agreement in a manner materially affecting the other without prior written consent, except as part of a lawful business reorganization where the assignee assumes the relevant obligations.",
          "Notices. Notices may be sent to contact details or electronic addresses in the proposal or otherwise confirmed in writing.",
          "Survival. Provisions which by nature should continue after expiry or termination, including accrued obligations, confidentiality, intellectual property, liability, and dispute provisions, will survive.",
        ]),
      ],
    },
    {
      heading: "XVIII. Webmail Service Terms, Acceptable Use, and Resource Allocation",
      blocks: [
        sh("1. Nature and Intended Use of the Service"),
        p(
          'ALTAVENTURES provides a business email hosting and webmail service (the "Webmail Service") intended exclusively for legitimate, ordinary, human-to-human email correspondence and business communications.'
        ),
        p(
          "The Webmail Service is designed for individual and team email conversations, including sending and receiving business inquiries, responding to customers, communicating with suppliers, coordinating with employees, and other genuine correspondence initiated or handled by people."
        ),
        p("The Webmail Service is NOT intended or authorized for:"),
        ul([
          "a. Bulk marketing, promotional, advertising, or mass email campaigns;",
          "b. Newsletters, mailing lists, email blasts, or mass distribution of announcements;",
          "c. Automated transactional or system-generated emails, including but not limited to one-time passwords (OTP), verification codes, password reset messages, automated receipts, order confirmations, account notifications, and similar system-triggered messages;",
          "d. Automated email sequences, cold email outreach, lead generation campaigns, or unsolicited sales prospecting;",
          "e. Domain warming, sender reputation manipulation, artificial engagement generation, or automated sending activities intended to establish or improve email deliverability;",
          "f. Sending messages to purchased, scraped, harvested, or otherwise improperly obtained recipient lists;",
          "g. Sending unsolicited, deceptive, misleading, fraudulent, or otherwise abusive communications; or",
          "h. Any activity that may compromise email deliverability, sender reputation, infrastructure integrity, or the availability of services to other customers.",
        ]),
        p(
          "Clients requiring marketing email, newsletter distribution, bulk email, or transactional/system-generated email capabilities must contact ALTAVENTURES to obtain a separate service specifically designed and authorized for those purposes."
        ),

        sh("2. User Access and Shared Mailbox Responsibility"),
        p(
          "The Webmail Service does not impose additional subscription charges solely based on the number of individuals authorized to access a client's mailbox through its connected administration panel, subject to the client's subscribed service plan and applicable security restrictions."
        ),
        p(
          "Multiple authorized users may access the same mailbox through the client's administration panel. The Client acknowledges and agrees that any individual who has been granted valid access to the relevant administration panel and its Webmail functionality may be able to access the connected mailbox and its contents."
        ),
        p("The Client is solely responsible for:"),
        ul([
          "a. Managing the users and personnel who have access to its administration panel and connected email accounts;",
          "b. Ensuring that mailbox access is granted only to authorized individuals;",
          "c. Maintaining the confidentiality of login credentials and access information;",
          "d. Promptly removing or revoking access for employees, contractors, representatives, or other individuals who are no longer authorized;",
          "e. Implementing appropriate internal access controls and security practices; and",
          "f. All activities performed through its mailbox by its authorized users or individuals who obtain access through the Client's systems.",
        ]),
        p(
          "The Client acknowledges that shared mailbox access may allow authorized users to view, send, receive, modify, or delete email communications, depending on the permissions and functionality provided."
        ),
        p(
          "ALTAVENTURES shall not be responsible for unauthorized disclosure, alteration, deletion, or misuse of mailbox contents resulting from the Client's internal user management, failure to revoke access, compromised credentials, or actions of individuals authorized by the Client, except to the extent directly caused by ALTAVENTURES' own breach of its obligations under applicable law or this Agreement."
        ),

        sh("3. Storage Allocation and Resource Consumption"),
        p(
          "ALTAVENTURES does not impose an arbitrary fixed limit on the number of messages or amount of storage a Client may require, provided that such usage remains within reasonable resource consumption levels and does not adversely affect the stability, performance, security, or availability of the Webmail Service."
        ),
        p(
          "The Client acknowledges that email storage, attachments, message processing, search indexing, and other related activities consume infrastructure resources and may generate additional operating costs."
        ),
        p("Where the Client's storage consumption or overall resource utilization substantially exceeds the ordinary allocation associated with its subscribed service plan, ALTAVENTURES reserves the right to:"),
        ul([
          "a. Notify the Client of its current resource consumption;",
          "b. Recommend an appropriate storage or service plan upgrade;",
          "c. Propose reasonable additional charges based on the Client's actual or projected resource requirements; and",
          "d. Implement reasonable resource management measures where necessary to protect service continuity and infrastructure stability.",
        ]),
        p(
          "ALTAVENTURES shall endeavor to notify the Client before imposing additional recurring charges arising from increased resource consumption. Any proposed increase in subscription or service charges shall be communicated to the Client for acknowledgment and approval before implementation, except for charges already expressly authorized under the Client's existing subscription or applicable usage-based pricing terms."
        ),
        p(
          "If the Client declines a proposed upgrade or additional charge and its continued resource consumption materially threatens service stability or exceeds the available infrastructure capacity, ALTAVENTURES may, upon reasonable notice where practicable, restrict further resource-intensive usage, require the Client to reduce consumption, or suspend the affected service as reasonably necessary."
        ),

        sh("4. Fair Use and Infrastructure Protection"),
        p("The Client agrees to use the Webmail Service responsibly and in a manner consistent with its intended business email purpose."),
        p("The Client shall not:"),
        ul([
          "a. Generate excessive or abnormal email traffic that is inconsistent with ordinary human-to-human correspondence;",
          "b. Operate automated scripts, bots, bulk-sending software, or external applications to generate large volumes of outbound messages;",
          "c. Use the Webmail Service as an SMTP relay, bulk email delivery platform, marketing automation system, or transactional email gateway;",
          "d. Engage in practices that generate excessive bounced messages, spam complaints, recipient rejections, or other indicators of abusive sending behavior;",
          "e. Attempt to circumvent sending restrictions, rate limits, security controls, or other infrastructure safeguards;",
          "f. Use the Webmail Service to distribute malicious attachments, harmful files, phishing links, malware, ransomware, or other harmful content;",
          "g. Impersonate another individual, organization, business, or domain, or engage in email spoofing, identity fraud, or deceptive sender practices;",
          "h. Access, interfere with, probe, or attempt to compromise the accounts, mailboxes, systems, or data of other clients or third parties;",
          "i. Use the Webmail Service for unlawful activities, harassment, fraud, threats, or other prohibited conduct; or",
          "j. Engage in any activity that may expose ALTAVENTURES, its infrastructure, other clients, or third-party service providers to security risks, reputational damage, operational disruption, or regulatory liability.",
        ]),
        p(
          "The Client acknowledges that email sending activity may be subject to technical restrictions, rate limits, filtering, reputation controls, and other safeguards that may be implemented or adjusted from time to time to maintain service integrity."
        ),
        p("No specific email delivery rate, sending volume, inbox placement, or uninterrupted sending capability is guaranteed."),

        sh("5. Monitoring, Abuse Prevention, and Service Restrictions"),
        p("ALTAVENTURES reserves the right to implement reasonable technical and operational safeguards to protect the Webmail Service, its infrastructure, and other customers."),
        p(
          "Such safeguards may include monitoring service utilization, identifying unusual sending patterns, detecting excessive bounce rates, investigating abuse reports, applying sending restrictions, temporarily disabling outbound email, restricting affected accounts, or suspending services where necessary."
        ),
        p(
          "Where ALTAVENTURES reasonably believes that an account is being used for spam, phishing, malware distribution, unauthorized mass communication, compromised account activity, or any other prohibited purpose, ALTAVENTURES may immediately restrict or suspend the affected account or service without prior notice when necessary to prevent further harm, protect infrastructure, or comply with a third-party security requirement."
        ),
        p("Where reasonably practicable, ALTAVENTURES shall notify the Client of the restriction and provide information regarding the issue and any corrective action required."),
        p(
          "ALTAVENTURES may require the Client to cooperate with investigations, secure compromised accounts, change credentials, remove malicious content, or demonstrate that the prohibited activity has ceased before restoring service."
        ),
        p("Repeated violations, serious abuse, or failure to implement required corrective measures may result in permanent service termination."),

        sh("6. Third-Party Infrastructure and Service Dependencies"),
        p("The Client acknowledges that the Webmail Service relies on third-party infrastructure, networks, email delivery systems, and other external technologies to operate."),
        p(
          "Accordingly, the availability, functionality, sending capacity, receiving capacity, security requirements, and technical limitations of the Webmail Service may be affected by circumstances beyond ALTAVENTURES' direct control."
        ),
        p(
          "ALTAVENTURES shall not be held responsible for service interruptions, email rejections, delivery delays, spam-folder placement, external filtering, third-party restrictions, or changes in technical requirements arising from external email providers, network operators, infrastructure providers, or other third-party systems, except to the extent caused by ALTAVENTURES' own breach of this Agreement or applicable law."
        ),
        p("ALTAVENTURES does not guarantee that every email sent will reach its intended recipient, appear in the recipient's inbox, or be delivered within a specific period."),

        sh("7. Mailbox Content, Security, and Data Responsibility"),
        p("The Client retains responsibility for the legality, accuracy, confidentiality, and appropriateness of all information transmitted, received, or stored through its email accounts."),
        p(
          "The Client is responsible for maintaining appropriate access controls, safeguarding credentials, and promptly reporting suspected unauthorized access, account compromise, or security incidents to ALTAVENTURES."
        ),
        p("The Client must not use the Webmail Service to store or transmit content that violates applicable laws, infringes third-party rights, or exposes the service to unnecessary security or legal risks."),
        p(
          "ALTAVENTURES shall implement reasonable measures to protect the Webmail Service and associated infrastructure. However, the Client acknowledges that no internet-based email service can guarantee absolute security, uninterrupted availability, or immunity from unauthorized access, data loss, cyberattacks, or technical failures."
        ),
        p("The Client is encouraged to maintain independent copies of important business communications and attachments where necessary."),

        sh("8. Service Availability, Suspension, and Termination"),
        p("ALTAVENTURES reserves the right to temporarily restrict, suspend, or terminate the Webmail Service, in whole or in part, in the following circumstances:"),
        ul([
          "a. Violation of these Webmail Service Terms or the general Service Agreement;",
          "b. Non-payment, overdue subscription fees, or expiration of the subscribed service;",
          "c. Suspected spam, abuse, fraudulent activity, or prohibited email usage;",
          "d. Compromised credentials or suspected unauthorized account access;",
          "e. Excessive resource consumption that materially affects service stability or availability;",
          "f. Security threats, infrastructure incidents, or third-party service restrictions;",
          "g. Legal or regulatory requirements; or",
          "h. Circumstances where continued operation would reasonably expose ALTAVENTURES, its infrastructure, or other customers to material harm.",
        ]),
        p("Where the circumstances permit, ALTAVENTURES shall provide reasonable prior notice and an opportunity for the Client to address the issue."),
        p(
          "However, immediate restrictions or suspension may be implemented without prior notice where necessary to prevent abuse, protect infrastructure, address security incidents, or comply with applicable legal or third-party requirements."
        ),
        p(
          "Termination or suspension shall not automatically entitle the Client to a refund of previously paid fees, particularly where such action results from the Client's violation of these Terms, subject to applicable consumer protection laws and other mandatory legal requirements."
        ),

        sh("9. Separate Services for Specialized Email Requirements"),
        p("The Client acknowledges that the Webmail Service is intended for ordinary business correspondence and is not a substitute for specialized email delivery platforms."),
        p("Clients requiring any of the following must obtain a separate service from ALTAVENTURES or another appropriate provider:"),
        ul([
          "Bulk email marketing and promotional campaigns;",
          "Newsletters and mailing list distribution;",
          "OTP and account verification messages;",
          "Automated password resets and system notifications;",
          "Order confirmations, receipts, and transactional notifications;",
          "High-volume automated email sending;",
          "Marketing automation and scheduled email sequences.",
        ]),
        p("ALTAVENTURES may offer or recommend separate services for these requirements, subject to availability, separate pricing, technical requirements, and applicable service terms."),

        sh("10. Acknowledgment and Acceptance"),
        p("By subscribing to, accessing, or using the Webmail Service, the Client confirms that it has read, understood, and agreed to comply with these Webmail Service Terms."),
        p(
          "The Client further acknowledges that violations may result in sending restrictions, temporary suspension, additional resource charges where properly authorized, or permanent termination of the affected service."
        ),
        p(
          "These provisions shall be read together with the general ALTAVENTURES Service Agreement. In the event of a conflict, the provisions imposing the more specific requirements for Webmail usage shall govern matters relating to the Webmail Service, to the extent permitted by applicable law."
        ),
      ],
    },
    {
      heading: "XIX. Electronic Agreement and Acceptance",
      blocks: [
        p(
          "The parties agree that this Agreement may be presented, accepted, and signed electronically. Each party consents to electronic signatures and records and agrees that an electronic signature or recorded electronic acceptance attributable to that party may evidence its intention to be bound, subject to applicable law. Electronic copies may be retained and treated as original records."
        ),
        p(
          "By electronically signing this Agreement, the Client confirms that it has read and understood the terms, had the opportunity to ask questions or seek independent advice, and agrees to be bound. ALTAVENTURES' authorized representative likewise confirms acceptance on behalf of the Service Provider."
        ),
      ],
    },
  ],
};
