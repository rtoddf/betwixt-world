import {defineField, defineType} from 'sanity'

// One scene: residents reacting to a Pop Quiz score.
// Who's talking comes from the <v Name> tags in the captions file.
export const scoreReaction = defineType({
  name: 'scoreReaction',
  title: 'Score Reactions',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Only shows in Studio, e.g. "Amity and Sphen - low".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'date',
      description: "The scene won't play on the site before this date.",
    }),
    defineField({
      name: 'band',
      title: 'Score Band',
      type: 'string',
      description:
        'Which third of the score this is for. In a 12-question quiz: low is 0-3, middle is 4-7, high is 8-12.',
      options: {
        list: [
          {title: 'Low', value: 'low'},
          {title: 'Middle', value: 'middle'},
          {title: 'High', value: 'high'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'audioFile',
      title: 'Audio File',
      type: 'file',
      options: {accept: '.mp3'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'audioCaptions',
      title: 'Audio Captions',
      type: 'file',
      description: 'The .vtt file. Every line needs a speaker tag, like <v Sphen>.',
      options: {accept: '.vtt'},
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'band',
    },
  },
})
