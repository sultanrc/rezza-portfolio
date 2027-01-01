import {CaseIcon} from '@sanity/icons/Case'
import {defineField, defineType} from 'sanity'

export const experienceType = defineType({
  name: 'experience',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'period',
      type: 'string',
      description: 'e.g. "Jul 25 - Present" or "Mar 23 - Mar 25"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first.',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'company',
      position: 'position',
      period: 'period',
    },
    prepare({title, position, period}) {
      return {
        title,
        subtitle: [position, period].filter(Boolean).join(' • '),
      }
    },
  },
})
