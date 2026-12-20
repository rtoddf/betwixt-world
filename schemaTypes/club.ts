import {defineField, defineType} from 'sanity'

export const club = defineType({
  name: 'club',
  title: 'Club',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'images', title: 'Images & Colors'},
    {name: 'audio', title: 'Audio'},
    {name: 'slots', title: 'Slots'},
    {name: 'members', title: 'Members'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'content',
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
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
      group: 'content',
    }),
    defineField({
      name: 'stamp',
      title: 'Stamp',
      type: 'image',
      options: {accept: '.svg'},
      group: 'images',
    }),
    defineField({
      name: 'image',
      title: 'Club Image',
      type: 'image',
      options: {accept: '.svg'},
      group: 'images',
    }),
    defineField({
      name: 'members',
      title: 'Members',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'resident'}]}],
      group: 'members',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
})
