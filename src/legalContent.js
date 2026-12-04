// Policy text from Zo's "drip-live-policies.html" (last updated November 24, 2026).
// Each section: { heading, body: [item] } where an item is a paragraph (string or JSX),
// an array (bullet list) or { table: { head, rows } }.
import React from 'react';
import { Link } from 'react-router-dom';

const LAST_UPDATED = 'November 24, 2026';

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Email = () => <a href="mailto:team@drip.live">team@drip.live</a>;

const VuzixSafety = () => <Ext href="https://www.vuzix.com/pages/safety-warranty">Safety &amp; Warranty</Ext>;

export const terms = {
  title: 'Terms of Use',
  updated: LAST_UPDATED,
  sections: [
    {
      heading: '1. About these Terms',
      body: [
        'These Terms of Use ("Terms") govern access to and use of drip.live, the drip.live mobile and web applications, the drip.live console, and any drip.live software designed to run on compatible mobile devices and augmented reality (AR) or extended reality (XR) hardware (together, the "Platform"). The Platform is operated by DAMN, XOXO Inc., a company incorporated in Ontario, Canada ("drip.live", "we", "us", "our").',
        'drip.live is a business-to-business software platform. Organizations use it to create and run interactive AR experiences, such as AR scavenger hunts, placed 3D content and live-streamed events, which people view on mobile phones and smart glasses.',
        <>
          These Terms work together with our <Link to="/privacy">Privacy Policy</Link>,{' '}
          <Link to="/refunds">Refund &amp; Cancellation Policy</Link> and <Link to="/safety">Safety &amp; Risk Policy</Link>.
        </>,
      ],
    },
    {
      heading: '2. Who these Terms apply to',
      body: [
        [
          'Clients: businesses and institutions that engage drip.live under an order form, statement of work or other written agreement (an "Agreement").',
          'Participants: individuals who take part in an experience a Client runs on the Platform, for example by joining an AR hunt or viewing content on a phone or smart glasses.',
          'Partners: artists, developers and hardware partners who work with drip.live under a separate partner agreement.',
          'Visitors: anyone browsing drip.live without an account.',
        ],
        'Commercial agreements: every Agreement incorporates these Terms and our other policies by reference. The Agreement sets out the commercial terms, such as scope, fees and dates. If the Agreement and these Terms conflict, the Agreement governs for that Client, then these Terms, then our other policies.',
      ],
    },
    {
      heading: '3. Acceptance',
      body: [
        'You accept these Terms and our Privacy Policy by ticking the acceptance box when you create an account, register for updates or join an experience, or, for Clients, by signing an Agreement. We record the date, time and version of the Terms you accepted. If you use the Platform on behalf of an organization, you confirm you are authorized to accept these Terms for it. If you do not agree, do not use the Platform.',
      ],
    },
    {
      heading: '4. Eligibility',
      body: [
        "Client accounts may only be created by people aged 18 or older acting for an organization. Participants must be at least 13. Participants under the age of majority where they live confirm they have a parent or guardian's consent where local law requires it.",
      ],
    },
    {
      heading: '5. Third-party hardware and services',
      body: [
        'drip.live is a software and infrastructure layer. We do not manufacture the phones, smart glasses or other devices used to access the Platform, and we rely on third-party services to run it.',
        [
          <>
            Hardware: devices are governed by their manufacturer's own terms, warranty and safety instructions. For Vuzix
            smart glasses, see Vuzix's <VuzixSafety />, <Ext href="https://www.vuzix.com/support/EULA">software licence</Ext>{' '}
            and <Ext href="https://www.vuzix.com/pages/privacy-policy">Privacy Policy</Ext>.
          </>,
          "Device capabilities: features that depend on smart glasses or other devices rely on that hardware's capabilities and firmware, and may differ between devices.",
          "Our devices: where drip.live provides smart glasses as part of a Client deployment, the devices remain our property and are governed by the Client's Agreement and our Refund & Cancellation Policy.",
          'Third-party services: where the Platform or our website uses third-party services, such as Google and Meta analytics, their own terms and privacy policies also apply. Our Privacy Policy lists these providers and links to their policies.',
        ],
      ],
    },
    {
      heading: '6. Licence',
      body: [
        'Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable licence to use the Platform for its intended purpose. You may not:',
        [
          'copy, modify, reverse-engineer, decompile or create derivative works of the Platform;',
          'resell, sublicense or commercially exploit the Platform outside an Agreement;',
          'access the Platform other than through the interfaces we provide.',
        ],
      ],
    },
    {
      heading: '7. Intellectual property',
      body: [
        "The Platform, its software, design, 3D and AR rendering technology, and all content we provide are owned by DAMN, XOXO Inc. or its licensors. The Platform's technology is the subject of pending patent applications in Canada and the United States.",
        'The drip.. mark is registered in Canada (Registration No. TMA1,437,659) and is owned by or licensed to DAMN, XOXO Inc. Without our prior written permission, you may not use our names, logos or marks in a way that implies endorsement, or register any domain, social handle or business name likely to be confused with them.',
        'Client and partner content: you keep ownership of content you upload, such as logos, 3D assets, video and music. You grant us a worldwide, royalty-free licence to host, display and stream that content as needed to deliver your experience. You confirm you have the rights to everything you upload.',
      ],
    },
    {
      heading: '8. Fees and payment',
      body: [
        'Fees, payment terms and deliverables for Clients are set out in each Agreement. Payments are processed by third-party payment processors. Unless an Agreement says otherwise, invoices are due within 30 days and amounts are in Canadian dollars, plus applicable taxes. Refunds and cancellations are governed by our Refund & Cancellation Policy. Participants are not charged to take part in Client experiences.',
      ],
    },
    {
      heading: '9. Rewards',
      body: [
        'Some experiences include points, badges or rewards. These have no cash value, cannot be transferred, and may be changed or ended by drip.live or the Client running the experience.',
      ],
    },
    {
      heading: '10. Camera and location',
      body: [
        "AR features need your device's camera, and some experiences need your location. The Platform asks for your permission before using either, and you can withdraw it at any time in your device settings, although some features will then stop working. Camera processing happens on your device; camera images are not sent to or stored on our servers unless a feature clearly tells you and asks for your consent. We do not use facial recognition or biometric identification.",
      ],
    },
    {
      heading: '11. Prohibited conduct',
      body: [
        'You agree not to:',
        [
          'use GPS spoofing, bots, emulators or other means to fake presence, engagement or results;',
          'hack, exploit or interfere with the Platform, its rewards or its payment systems;',
          'create multiple accounts to get around limits or fraud controls;',
          'harass or threaten other people, or interfere with venue or event staff;',
          "upload content that is unlawful or infringes anyone's rights;",
          'record or redistribute content from the Platform without permission.',
        ],
        'We may suspend access and withdraw rewards for any breach.',
      ],
    },
    {
      heading: '12. Safety',
      body: [
        <>
          Using AR and smart glasses in physical spaces carries real-world risks. Our{' '}
          <Link to="/safety">Safety &amp; Risk Policy</Link> sets out how to use the Platform safely and what Clients must
          do for on-site deployments. You agree to follow it, along with the device manufacturer's safety instructions and
          the instructions of event and venue staff.
        </>,
      ],
    },
    {
      heading: '13. Disclaimers',
      body: [
        'THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE", WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT, EXCEPT AS SET OUT IN AN AGREEMENT. WE DO NOT GUARANTEE UNINTERRUPTED SERVICE, THE ACCURACY OF LOCATION OR AR PLACEMENT, OR COMPATIBILITY WITH ANY PARTICULAR DEVICE.',
      ],
    },
    {
      heading: '14. Limitation of liability',
      body: [
        'To the maximum extent permitted by law, neither party, nor its officers, directors and employees, is liable to the other for indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue, data or goodwill.',
        "Each party's total liability for all claims, including its indemnity obligations under section 15, is limited to the greater of the fees paid to drip.live under the relevant Agreement in the 12 months before the claim, or CAD $100, unless an Agreement sets a different limit. This limit applies equally to both parties.",
        'These limits do not apply to fraud or to any liability that cannot be limited by law.',
      ],
    },
    {
      heading: '15. Indemnity',
      body: [
        'Each party (the "indemnifying party") agrees to indemnify the other party and its officers, directors and employees against third-party claims, losses and reasonable legal costs, but only to the extent they arise from the indemnifying party\'s gross negligence or wilful misconduct. This applies equally to you and to us.',
        "Each party's indemnity is subject to the limit of liability in section 14. The party seeking indemnity must notify the other promptly, let it control the defence, and cooperate reasonably.",
      ],
    },
    {
      heading: '16. Suspension and termination',
      body: [
        'We may suspend or end access to the Platform for suspected fraud, infringement, safety concerns or breach of these Terms. Clients may end their use as set out in their Agreement. Participants and other users may delete their account at any time from their account settings or by contacting us.',
      ],
    },
    {
      heading: '17. Governing law',
      body: [
        'These Terms are governed by the laws of Ontario and the federal laws of Canada that apply there. Disputes are subject to the exclusive jurisdiction of the courts of Ontario, except where consumer protection law requires otherwise.',
      ],
    },
    {
      heading: '18. Changes to these Terms',
      body: [
        'We may update these Terms. Each version carries its "Last updated" date, and earlier versions are available on request. How we tell you depends on the change:',
        [
          'Material changes (rights, fees, liability, data use): we email account holders and Clients at least 30 days before the change takes effect, show a notice on the website and in the app, and ask you to accept the new version with the checkbox the next time you sign in.',
          'Minor changes (clarifications, formatting, contact details): we update the date and post the new version here.',
          'Changes required by law or for security: these may take effect immediately, and we notify you as soon as we can.',
        ],
        'For Clients with a signed Agreement, changes to these Terms do not alter the agreed commercial terms before the Agreement renews, unless the Client agrees in writing.',
      ],
    },
    {
      heading: '19. General',
      body: [
        'If any part of these Terms is found unenforceable, the rest remains in effect. These Terms, together with any Agreement and our Privacy Policy, Refund & Cancellation Policy and Safety & Risk Policy, are the entire agreement between you and us about the Platform.',
      ],
    },
    {
      heading: '20. Contact',
      body: [
        <>
          DAMN, XOXO Inc. · Toronto, Ontario, Canada · <Email />
        </>,
      ],
    },
  ],
};

export const privacy = {
  title: 'Privacy Policy',
  updated: LAST_UPDATED,
  sections: [
    {
      heading: '1. Who we are',
      body: [
        "drip.live is operated by DAMN, XOXO Inc., Toronto, Ontario, Canada. This policy explains how we handle personal information across drip.live, our mobile and web applications, our console, and our AR software. We comply with Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and, for people in Quebec, the Act respecting the protection of personal information in the private sector (Law 25).",
      ],
    },
    {
      heading: '2. Information we collect',
      body: [
        [
          'Account information: name, email address, phone number and organization details for Client users; name or username and email for Participants who create an account.',
          'Consent records: the date, time and version of the Terms and this policy you accepted.',
          'Business and billing information: company name, billing contact and invoicing details. Card payments are handled by our payment processor; we do not store full card numbers.',
          'Location data: only where an experience depends on location, such as an AR hunt or venue check-in, and only after you allow it. We do not keep a continuous location history.',
          'Experience and usage data: which experiences you join, actions taken, rewards earned and time spent. Clients receive this in aggregate to measure their experiences.',
          'Camera data: see section 3.',
          'Device data: device type, operating system, app version and connected AR hardware model, for compatibility and support.',
          'Website data: IP address, browser type, referring pages and on-site activity, collected through cookies (see section 9).',
        ],
      ],
    },
    {
      heading: '3. Camera and location permissions',
      body: [
        "The Platform asks for your permission before it uses your camera or location, through your device's own permission prompt. You can withdraw permission at any time in your device settings; the features that need it will then stop working.",
        'AR features process camera input on your device to place content. Camera images are not sent to or stored on our servers unless a feature clearly tells you and asks for your consent first. We do not use facial recognition or biometric identification.',
      ],
    },
    {
      heading: '4. How we use it',
      body: [
        [
          'To provide, secure and support the Platform and your account',
          'To run experiences, rewards and analytics for Clients',
          'To invoice Clients and meet tax and accounting obligations',
          'To prevent fraud, duplicate accounts and abuse',
          'To improve the Platform',
          "To send service messages, and marketing only where you have consented, in line with Canada's Anti-Spam Legislation (CASL)",
        ],
      ],
    },
    {
      heading: '5. Service providers and where data is stored',
      body: [
        'We do not sell personal information. We share it only with the service providers below, under confidentiality and data protection obligations; with the Client running an experience you join, limited to what they need, usually aggregated results; and with authorities where required by law.',
        'Platform data is hosted on Amazon Web Services in Canada. Some providers store or process data outside Canada, mainly in the United States, where it may be subject to local law, including access by courts and authorities there.',
        {
          table: {
            head: ['Provider', 'What it does', 'Where data is stored'],
            rows: [
              ['Amazon Web Services', 'Platform hosting and databases', 'Canada'],
              ['Google Firebase', 'App backend and sign-in', 'United States'],
              ['Wowza', 'Live video streaming', 'United States'],
              ['Microsoft', 'Business email', 'Canada and United States'],
              ['Google Analytics', 'Website analytics', 'United States'],
              ['Meta', 'Website analytics and ad measurement', 'United States'],
              ['Payment processor', 'Client payments', 'United States'],
            ],
          },
        },
        <>
          Google and Meta have their own policies on how they use information from websites that use their tools:{' '}
          <Ext href="https://policies.google.com/technologies/partner-sites">
            How Google uses information from sites that use its services
          </Ext>{' '}
          and the <Ext href="https://www.facebook.com/privacy/policy/">Meta Privacy Policy</Ext>. You can opt out of Google
          Analytics with Google's <Ext href="https://tools.google.com/dlpage/gaoptout">browser add-on</Ext>.
        </>,
      ],
    },
    {
      heading: '6. Retention and deletion',
      body: [
        'We keep personal information only as long as needed for the purposes above. You can delete your account at any time from your account settings or by contacting us. Some records, such as invoices and consent records, are kept as long as Canadian law requires, typically seven years for tax records.',
      ],
    },
    {
      heading: '7. Your rights',
      body: [
        <>
          You can ask to access or correct your personal information, ask us to delete it, or withdraw consent to optional
          uses such as marketing and analytics. Contact <Email /> and we will respond within 30 days. You may also contact
          the Office of the Privacy Commissioner of Canada, or, in Quebec, the Commission d'accès à l'information.
        </>,
      ],
    },
    {
      heading: '8. Children',
      body: [
        'The Platform is not intended for children under 13, and we do not knowingly collect their personal information. Where local law sets a higher age for consent, that age applies.',
      ],
    },
    {
      heading: '9. Cookies',
      body: [
        'Our website uses:',
        [
          'Essential cookies for security, sign-in and core functions. These are always on.',
          'Analytics cookies from Google and Meta to understand how the website is used in aggregate. Experience metrics on the Platform are measured with our own tools.',
          'Marketing cookies only if we run advertising campaigns.',
        ],
        'Analytics and marketing cookies load only after you agree to them in our cookie banner, and you can change your choice at any time from the banner or your browser settings.',
      ],
    },
    {
      heading: '10. Security',
      body: [
        'We use encryption in transit (HTTPS/TLS), access controls and secure password storage. No system is completely secure. If a breach creates a real risk of significant harm, we will notify affected people and the Privacy Commissioner as the law requires.',
      ],
    },
    {
      heading: '11. Changes',
      body: [
        'We update this policy as our services change. Each version carries its "Last updated" date. We notify account holders of material changes by email and with a notice on the website and in the app at least 30 days before they take effect, and ask you to accept the new version where the change affects how we use your information.',
      ],
    },
    {
      heading: '12. Contact',
      body: [
        <>
          Privacy questions or requests: <Email /> · DAMN, XOXO Inc., Toronto, Ontario, Canada
        </>,
      ],
    },
  ],
};

export const refunds = {
  title: 'Refund & Cancellation Policy',
  updated: LAST_UPDATED,
  intro: [
    'drip.live is a business-to-business platform operated by DAMN, XOXO Inc. All paid services are provided under a signed agreement, order form or approved invoice, which sets out the deliverables, timeline and payment terms. Where that agreement differs from this policy, the agreement applies.',
  ],
  sections: [
    {
      heading: 'Pilots and projects',
      body: [
        'Clients may cancel in writing at least 14 days before the scheduled start date for a full refund, less any non-refundable costs already incurred, such as content production or third-party fees. Cancellations within 14 days of the start date are non-refundable unless agreed otherwise in writing. If we cancel, you receive a full refund of amounts paid for undelivered work.',
      ],
    },
    {
      heading: 'Subscriptions and licensing',
      body: [
        'Clients may cancel at any time, effective at the end of the current billing period. We do not refund partial periods.',
      ],
    },
    {
      heading: 'Smart-glasses hardware',
      body: [
        'Smart glasses provided as part of a deployment remain the property of DAMN, XOXO Inc. and must be returned in working condition at the end of the deployment. The Client is responsible for loss or damage beyond normal wear, as set out in the agreement. Any hardware deposit is refunded once the devices are returned and checked.',
      ],
    },
    {
      heading: 'Participants',
      body: ['Participants are not charged to take part in experiences, so no refunds apply to them.'],
    },
    {
      heading: 'Problems with a service',
      body: [
        <>
          If a service was not delivered as agreed, email <Email /> within 14 days of delivery. We will work with you to
          fix it, redeliver it, or issue a full or partial refund.
        </>,
      ],
    },
    {
      heading: 'How refunds are paid',
      body: ['Approved refunds are returned to the original payment method within 10 business days.'],
    },
    {
      heading: 'Contact',
      body: [
        <>
          DAMN, XOXO Inc. · Toronto, Ontario, Canada · <Email />
        </>,
      ],
    },
  ],
};

export const safety = {
  title: 'Safety & Risk Policy',
  updated: LAST_UPDATED,
  intro: [
    <>
      AR and smart glasses put digital content into real, physical spaces. This policy sets out how Participants should
      use drip.live safely, and what drip.live and Clients each do to manage risk at on-site deployments. It forms part of
      our <Link to="/terms">Terms of Use</Link>.
    </>,
  ],
  sections: [
    {
      heading: '1. Using AR safely',
      body: [
        [
          'Stay aware of your surroundings. Stop moving before you look at your screen or glasses.',
          'Do not use AR features while driving, cycling, riding a scooter or operating machinery.',
          'Never enter roads, private property or restricted areas to reach AR content. If content appears somewhere unsafe, skip it and tell event staff.',
          'Watch for stairs, kerbs, traffic, water and other people.',
          'Follow the instructions of event and venue staff at all times.',
        ],
      ],
    },
    {
      heading: '2. Using smart glasses',
      body: [
        [
          <>
            Follow the manufacturer's safety instructions. For Vuzix glasses, see Vuzix's <VuzixSafety /> information.
          </>,
          'Take regular breaks. Stop using the glasses straight away if you feel dizzy, nauseous, disoriented or get eye strain or a headache.',
          'If you have epilepsy, a history of seizures, or a heart, vision or balance condition, ask a doctor before using smart glasses.',
          'Do not wear smart glasses as a replacement for prescription or safety eyewear.',
          'Shared glasses are cleaned between users at drip.live deployments.',
        ],
      ],
    },
    {
      heading: '3. Minors',
      body: [
        "Participants must be at least 13. Participants under 18 must be supervised by a parent, guardian or the Client's staff at on-site deployments. Smart glasses are only provided to minors where the manufacturer's age guidance allows it.",
      ],
    },
    {
      heading: '4. On-site deployments',
      body: [
        'Before each deployment, drip.live and the Client agree a short risk assessment covering:',
        [
          'where AR content is placed, keeping it away from roads, stairs, water and restricted areas;',
          'expected crowd size, routes and accessible alternatives;',
          'staff on site, first aid and emergency procedures, which the Client or venue provides;',
          'how devices are handed out, cleaned, charged and returned;',
          'signage telling people that AR and cameras are in use.',
        ],
        'We may move or remove AR content, or pause an experience, at any time if we consider it unsafe.',
      ],
    },
    {
      heading: '5. Client responsibilities',
      body: [
        'Clients are responsible for the venue and its existing safety procedures, any permits the event needs, supervising minors, and briefing their staff. Clients must tell us about any hazard, restriction or incident they become aware of.',
      ],
    },
    {
      heading: '6. Reporting an incident',
      body: [
        <>
          Report any injury, near miss, safety concern or lost or damaged device to event staff straight away, and to{' '}
          <Email /> within 24 hours. We log every incident and review it with the Client.
        </>,
      ],
    },
    {
      heading: '7. Contact',
      body: [
        <>
          DAMN, XOXO Inc. · Toronto, Ontario, Canada · <Email />
        </>,
      ],
    },
  ],
};
