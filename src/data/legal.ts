import { WHATSAPP_DISPLAY } from './site'

export interface LegalSection {
  heading: string
  body: string[]
}

export interface LegalDocument {
  path: string
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

/*
 * DRAFT legal text written to match what this static site actually does today
 * (no forms, accounts, cookies or analytics). It is not legal advice — review it,
 * and update it when features like a backend, analytics or payments are added.
 */

export const privacyPolicy: LegalDocument = {
  path: '/privacy',
  title: 'Privacy Policy',
  updated: '30 November 2026',
  intro:
    'This page explains what happens to your information when you visit the MENTOR4U website or contact us from it. The short version: this website does not collect personal information.',
  sections: [
    {
      heading: 'Who we are',
      body: [
        `MENTOR4U provides live one-to-one DSA coaching and is run by Amit Kumar Mohanty. You can reach us on WhatsApp at ${WHATSAPP_DISPLAY}.`,
      ],
    },
    {
      heading: 'What this website collects',
      body: [
        'This website has no accounts, sign-up or contact forms, and it does not use advertising or analytics trackers. We do not set cookies and we do not collect your name, email address or phone number through the site.',
      ],
    },
    {
      heading: 'What is stored on your device',
      body: [
        'If you switch between light and dark mode, your choice is saved in your browser’s local storage so the site remembers it on your next visit. This stays on your device and is never sent to us. You can remove it at any time by clearing your browser’s site data.',
      ],
    },
    {
      heading: 'Contacting us on WhatsApp',
      body: [
        'The WhatsApp buttons open WhatsApp with a pre-written message. Nothing is sent until you press send, and you can edit the message first.',
        'If you do send a message, we receive the number you are messaging from, your WhatsApp name and whatever you write. We use this only to reply to you and to arrange coaching. WhatsApp itself is a service provided by a third party and is governed by its own terms and privacy policy.',
        'You can ask us to delete your conversation at any time by messaging us.',
      ],
    },
    {
      heading: 'Fonts and other resources',
      body: [
        'The fonts used on this website are served from the website itself, so your browser does not contact a font provider when you visit.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Like most websites, the service that hosts this site may keep standard technical server logs, such as your IP address, browser type and the pages requested. We do not use these logs to identify individual visitors.',
      ],
    },
    {
      heading: 'Links to other sites',
      body: [
        'This website links to LinkedIn. Once you leave this site, the other site’s own privacy policy applies.',
      ],
    },
    {
      heading: 'Students and parents',
      body: [
        'Parents and guardians are welcome to contact us on behalf of a student. This website does not knowingly collect personal information from anyone, including children.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'If this website starts collecting information, for example through a booking form or accounts, we will update this policy before that happens. The date at the top shows when it was last changed.',
      ],
    },
  ],
}

export const termsOfUse: LegalDocument = {
  path: '/terms',
  title: 'Terms of Use',
  updated: '30 November 2026',
  intro:
    'By using the MENTOR4U website you agree to these terms. They are short and are meant to be read.',
  sections: [
    {
      heading: 'About this website',
      body: [
        'This website describes MENTOR4U’s live one-to-one DSA coaching and lets you start a conversation with us on WhatsApp. It does not take bookings or payments.',
      ],
    },
    {
      heading: 'How coaching is arranged',
      body: [
        'Coaching is arranged directly with us. The class schedule, fees and payment terms are agreed with you before classes begin, and they are not set by this website.',
      ],
    },
    {
      heading: 'No guarantees',
      body: [
        'The step-by-step walkthroughs and other content on this site are for learning and illustration. We do not guarantee any particular result, such as a job offer, an interview outcome or an exam score. Your progress depends on many things, including your own practice.',
      ],
    },
    {
      heading: 'Acceptable use',
      body: [
        'Please use the website lawfully. Do not try to disrupt or overload it, gain unauthorised access to it, or use it to send spam or harmful content.',
      ],
    },
    {
      heading: 'Our content',
      body: [
        'The text, design, walkthroughs and code of this website belong to MENTOR4U unless stated otherwise. You may view the site and share its link, but please do not copy or republish its content without our permission. The fonts used are open-source fonts licensed under the SIL Open Font License.',
      ],
    },
    {
      heading: 'Third-party services and links',
      body: [
        'Links to WhatsApp, LinkedIn and other sites are provided for your convenience. We do not control those services and are not responsible for their content or practices.',
      ],
    },
    {
      heading: 'Limitation of liability',
      body: [
        'This website is provided “as is”. To the extent the law allows, MENTOR4U is not liable for any loss arising from your use of the website or from relying on its content.',
      ],
    },
    {
      heading: 'Changes to these terms',
      body: [
        'We may update these terms from time to time. The date at the top shows when they were last changed, and continuing to use the website means you accept the current version.',
      ],
    },
    {
      heading: 'Contact',
      body: [`Questions about these terms? Message us on WhatsApp at ${WHATSAPP_DISPLAY}.`],
    },
  ],
}
