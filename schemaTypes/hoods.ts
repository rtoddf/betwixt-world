import {defineField, defineType} from 'sanity'
import {slotsField} from './slots'

export const neighborhood = defineType({
  name: 'neighborhood',
  title: 'Neighborhood',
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
      name: 'name',
      title: 'Hood Name',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pronunciation',
      title: 'Pronunciation',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'color',
      title: 'Theme Color',
      type: 'string',
      options: {
        list: [
          {title: 'Amber', value: 'amber'},
          {title: 'Blue', value: 'blue'},
          {title: 'Burnt', value: 'burnt'},
          {title: 'Coral', value: 'coral'},
          {title: 'Gray', value: 'gray'},
          {title: 'Navy', value: 'navy'},
          {title: 'Teal', value: 'teal'},
          {title: 'Violet', value: 'violet'},
        ],
      },
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      group: 'content',
    }),
    defineField({
      name: 'region',
      title: 'Region',
      type: 'reference',
      to: [{type: 'region'}],
      group: 'content',
    }),
    defineField({
      name: 'date',
      title: 'Date Hood Launched',
      type: 'date',
      group: 'content',
    }),
    defineField({
      name: 'heroPosition',
      title: 'Hero Position',
      type: 'number',
      description: 'Slot on the homepage hero; empty = default',
      group: 'content',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'media',
    }),
    defineField({
      name: 'imagePng',
      title: 'PNG Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      group: 'media',
      description: 'Do the hotspot and crop',
    }),
    defineField({
      name: 'themeSong',
      title: 'Theme Song Available',
      type: 'file',
      group: 'media',
    }),
    defineField({
      name: 'shareText',
      title: 'Share Text',
      type: 'string',
      group: 'meta',
    }),
    defineField({
      name: 'etsySectionId',
      title: 'Etsy Shop Id',
      type: 'string',
      group: 'shop',
    }),
    slotsField,
  ],
})
