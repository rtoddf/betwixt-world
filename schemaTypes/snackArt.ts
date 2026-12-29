import {defineField, defineType} from 'sanity'

export const snackArt = defineType({
  name: 'snackArt',
  title: 'Snack Art',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'defaults', title: 'Defaults'},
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
      name: 'menuLine',
      title: 'Menu Line',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'image',
      title: 'SVG Image',
      type: 'image',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'content',
    }),
    defineField({
      name: 'soldOut',
      title: 'Sold Out',
      type: 'boolean',
      group: 'content',
      initialValue: false,
    }),
    defineField({
      name: 'tapeLine',
      title: 'Tape Line',
      type: 'text',
      rows: 2,
      group: 'content',
      hidden: ({document}) => document?.soldOut !== true,
    }),
    defineField({
      name: 'defaultFor',
      title: 'Default for',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'True/False', value: 'trueFalse'},
          {title: 'Multiple Choice', value: 'multipleChoice'},
          {title: 'Fill in the Blank', value: 'fillInTheBlank'},
          {title: 'Word of the Day', value: 'wordOfTheDay'},
          {title: 'Info', value: 'info'},
        ],
      },
      group: 'defaults',
    }),
    defineField({
      name: 'correctAnswerResponse',
      title: 'Default correct answer response',
      type: 'string',
      description: 'Use {answer} where the correct answer goes',
      group: 'defaults',
      hidden: ({document}) =>
        document?.defaultFor == 'wordOfTheDay' || document?.defaultFor == 'info',
    }),
    defineField({
      name: 'incorrectAnswerResponse',
      title: 'Default incorrect answer response',
      type: 'string',
      description: 'Use {answer} where the correct answer goes',
      group: 'defaults',
      hidden: ({document}) =>
        document?.defaultFor == 'wordOfTheDay' || document?.defaultFor == 'info',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
})
