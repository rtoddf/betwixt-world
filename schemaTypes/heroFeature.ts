import {defineField, defineType} from 'sanity'

export const heroFeature = defineType({
  name: 'heroFeature',
  title: 'Hero Feature',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'date',
      title: 'Date live',
      type: 'date',
    }),
    defineField({
      name: 'imagePng',
      title: 'PNG Image',
      type: 'image',
      options: {
        accept: '.png',
        hotspot: true,
      },
      description: 'Do the hotspot and crop',
    }),
    defineField({
      name: 'ctaText',
      title: 'Call to Action Text',
      type: 'string',
    }),
    defineField({
      name: 'heroPosition',
      title: 'Hero Position',
      type: 'number',
      description: 'Slot on the homepage hero; empty = default',
    }),
    defineField({
      name: 'voiceFileHero',
      title: 'File for Hero',
      type: 'file',
      options: {accept: '.mp3'},
      description: 'No file = no Say hi badge on this card',
    }),
    defineField({
      name: 'voiceFileHeroCaptions',
      title: 'Hero Audio Captions',
      type: 'file',
      options: {accept: '.vtt'},
    }),
  ],
  preview: {
    select: {
      title: 'name',
    },
  },
})
