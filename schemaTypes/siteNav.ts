import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton: the header dropdown (the pill in Radio's slot).
// Top-level nav stays in code; this doc only feeds the dropdown.
// Order here = order on the site (drag to reorder).
// Nothing shows until its "Date live" is today or earlier, so a group or
// link can sit here ahead of time without pointing at a blank page.

const dateField = defineField({
  name: 'date',
  title: 'Date live',
  type: 'date',
  description: 'Hidden on the site until this date. Leave empty to keep it hidden.',
})

export const siteNav = defineType({
  name: 'siteNav',
  title: 'Site Nav',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Dropdown label',
      type: 'string',
      description: 'The pill text, e.g. "Around Town"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'groups',
      title: 'Groups',
      description: 'Each group is a column in the dropdown (Clubs, Games…)',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'navGroup',
          title: 'Group',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'link',
              title: 'Heading link',
              type: 'string',
              description: 'Optional. The group main page, e.g. /clubs',
            }),
            dateField,
            defineField({
              name: 'items',
              title: 'Links',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'navItem',
                  title: 'Link',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Label',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'link',
                      title: 'Link',
                      type: 'string',
                      description: 'Site path, e.g. /misc-labs',
                      validation: (Rule) => Rule.required(),
                    }),
                    dateField,
                  ],
                  preview: {
                    select: {title: 'label', link: 'link', date: 'date'},
                    prepare: ({title, link, date}) => ({
                      title,
                      subtitle: `${link ?? ''} · ${date ? `live ${date}` : 'hidden'}`,
                    }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'heading', date: 'date', items: 'items'},
            prepare: ({title, date, items}) => ({
              title,
              subtitle: `${items?.length ?? 0} links · ${date ? `live ${date}` : 'hidden'}`,
            }),
          },
        }),
      ],
    }),
  ],
})
