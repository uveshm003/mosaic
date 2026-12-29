import type { Field, GlobalConfig } from 'payload'
import { profileKeys } from '../../profiles'
import { isAdmin, isSignedIn } from '../access'
import { resumeVariants } from '../fields'

const access = { read: isSignedIn, update: isAdmin }

const link: Field[] = [
  { name: 'label', type: 'text', required: true },
  { name: 'url', type: 'text', required: true },
]

export const Person: GlobalConfig = {
  slug: 'person',
  access,
  versions: { drafts: true },
  fields: [
    // Not required so purge can blank a seeded person; the snapshot export checks it.
    { name: 'name', type: 'text' },
    { name: 'headlines', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'location', type: 'text' },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'The square photo beside the greeting on every home page.' },
    },
    { name: 'contactLinks', type: 'array', fields: link },
    { name: 'about', type: 'richText' },
    {
      // Only the resume export reads these; the sites never show them.
      name: 'resume',
      type: 'group',
      fields: [
        {
          name: 'name',
          type: 'text',
          admin: { description: 'The name at the top of the resume.' },
        },
        { name: 'phone', type: 'text' },
        {
          name: 'languages',
          type: 'text',
          admin: { description: 'The closing "Languages:" line.' },
        },
        {
          name: 'headlines',
          type: 'array',
          fields: [
            { name: 'variant', type: 'select', required: true, options: [...resumeVariants] },
            { name: 'text', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}

// The top of a site's home page: a status line, the big headline, a sentence or two, badges,
// and the "let's talk" bar under them. Empty fields fall back to the profile's tagline.
const heroField: Field = {
  name: 'hero',
  type: 'group',
  admin: { description: 'The top of this site’s home page.' },
  fields: [
    {
      name: 'status',
      type: 'text',
      admin: {
        description:
          'The small line after the green dot. On a one-page site, the line under Skills.',
      },
    },
    {
      name: 'headline',
      type: 'text',
      admin: { description: 'The big line. Defaults to the tagline.' },
    },
    {
      name: 'text',
      type: 'textarea',
      admin: {
        description:
          'One or two sentences under it. On a one-page site, the About bullets, one per line.',
      },
    },
    {
      name: 'badges',
      type: 'array',
      admin: { description: 'Short labels under the text. "Live" is green with a pulsing dot.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            {
              name: 'tone',
              type: 'select',
              required: true,
              defaultValue: 'plain',
              options: ['live', 'plain'],
            },
            {
              name: 'icon',
              type: 'select',
              options: ['briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles'],
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'talkTitle',
          type: 'text',
          admin: { description: 'E.g. "Building something? Let’s talk."' },
        },
        { name: 'talkText', type: 'text' },
      ],
    },
  ],
}

const engagementField: Field = {
  name: 'engagement',
  type: 'array',
  admin: { description: 'The steps of an engagement, in order.' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'when', type: 'text', admin: { description: 'For example "Week 1".' } },
    { name: 'summary', type: 'textarea' },
    {
      name: 'youGet',
      type: 'array',
      admin: { description: 'What the client has at the end of this step.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'yourPart',
      type: 'text',
      admin: { description: 'What the client does in this step.' },
    },
  ],
}

// The rest of the Freelance profile's words: who it is for, how Uvesh works, and answers to
// the usual questions. All of it is Uvesh's to write; the page shows only what is filled in.
const freelanceFields: Field[] = [
  {
    name: 'audience',
    type: 'array',
    admin: { description: 'Who the work is for, as short chips.' },
    fields: [{ name: 'text', type: 'text', required: true }],
  },
  engagementField,
  {
    name: 'principles',
    type: 'array',
    admin: { description: 'How you work, one promise per row.' },
    fields: [
      { name: 'title', type: 'text', required: true },
      { name: 'text', type: 'textarea' },
    ],
  },
  {
    name: 'faq',
    type: 'array',
    fields: [
      { name: 'question', type: 'text', required: true },
      { name: 'answer', type: 'textarea', required: true },
    ],
  },
]

export const Profiles: GlobalConfig = {
  slug: 'profiles',
  access,
  fields: profileKeys.map((key): Field => ({
    name: key,
    type: 'group',
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        defaultValue: false,
        admin: { description: 'Only enabled profiles are built.' },
      },
      { name: 'title', type: 'text' },
      { name: 'tagline', type: 'text' },
      { name: 'themeKey', type: 'text', defaultValue: key },
      {
        name: 'seo',
        type: 'group',
        fields: [
          { name: 'title', type: 'text' },
          { name: 'description', type: 'textarea' },
        ],
      },
      {
        name: 'primaryAction',
        type: 'group',
        fields: [
          { name: 'label', type: 'text' },
          { name: 'url', type: 'text' },
        ],
      },
      heroField,
      ...(key === 'freelance' ? freelanceFields : []),
      ...(key === 'fullstack'
        ? [
            {
              name: 'demoAdminUrl',
              type: 'text',
              admin: { description: 'The public demo admin. Its card shows once this is set.' },
            } satisfies Field,
          ]
        : []),
    ],
  })),
}

export const BrandSettings: GlobalConfig = {
  slug: 'brandSettings',
  access,
  fields: [
    {
      name: 'name',
      type: 'text',
      admin: { description: 'Placeholder until the brand-name checkpoint.' },
    },
    { name: 'domain', type: 'text' },
    { name: 'voiceNotes', type: 'textarea' },
  ],
}

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  access,
  fields: [
    { name: 'footerLinks', type: 'array', fields: link },
    { name: 'analyticsToken', type: 'text' },
  ],
}
