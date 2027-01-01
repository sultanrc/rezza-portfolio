import {WrenchIcon} from '@sanity/icons/Wrench'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const skillType = defineType({
  name: 'skill',
  type: 'document',
  icon: WrenchIcon,
  fields: [
    defineField({
      name: 'category',
      type: 'string',
      description: 'e.g. "ENGINEERING", "SOFTWARE", "PROJECT MANAGEMENT"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1),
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
      title: 'category',
      items: 'items',
    },
    prepare({title, items}) {
      const count = Array.isArray(items) ? items.length : 0
      return {
        title,
        subtitle: `${count} item${count === 1 ? '' : 's'}`,
      }
    },
  },
})
