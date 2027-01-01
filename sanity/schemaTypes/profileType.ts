import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'

export const profileType = defineType({
  name: 'profile',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'contact', title: 'Contact'},
    {name: 'resume', title: 'CV / Resume'},
  ],
  fields: [
    defineField({
      name: 'greeting',
      type: 'string',
      group: 'hero',
      initialValue: 'Hello',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      type: 'text',
      rows: 3,
      group: 'hero',
      description: 'Short intro text displayed after your name in the hero section.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'resume',
      title: 'CV / Resume (PDF)',
      type: 'file',
      group: 'resume',
      options: {
        accept: 'application/pdf',
      },
      description: 'Upload your latest CV/Resume in PDF format.',
    }),
    defineField({
      name: 'contactTitle',
      type: 'string',
      group: 'contact',
      initialValue: 'Your Next Project Starts with a Conversation',
    }),
    defineField({
      name: 'contactDescription',
      type: 'text',
      rows: 4,
      group: 'contact',
    }),
    defineField({
      name: 'contactButtonText',
      type: 'string',
      group: 'contact',
      initialValue: 'Get in Touch',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Profile',
        subtitle: subtitle || 'Portfolio profile & contact details',
      }
    },
  },
})
