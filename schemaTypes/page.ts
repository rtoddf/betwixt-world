import {defineField, defineType} from 'sanity'
import {slotsField} from './slots'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Theme & Media'},
    {name: 'meta', title: 'Meta'},
    {name: 'shop', title: 'Shop'},
    {name: 'slots', title: 'Slots'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'string',
    }),
    defineField({
      name: 'banner',
      title: 'Banner',
      type: 'object',
      fields: [
        defineField({name: 'alt', title: 'Alt Text', type: 'string'}),
        defineField({
          name: 'layers',
          title: 'Layers',
          type: 'array',
          description: 'One SVG for now.',
          validation: (Rule) => Rule.max(1),
          of: [
            {
              type: 'object',
              name: 'layer',
              fields: [
                defineField({
                  name: 'image',
                  title: 'SVG',
                  type: 'image',
                  options: {accept: '.svg'},
                  // validation: (Rule) => Rule.required(),
                }),
              ],
              preview: {select: {media: 'image'}},
            },
          ],
        }),
      ],
    }),
    slotsField,
  ],
})
