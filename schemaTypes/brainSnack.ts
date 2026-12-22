import {defineField, defineType} from 'sanity'

const snackTypeLabels: Record<string, string> = {
  trueFalse: 'True/False',
  multipleChoice: 'Multiple Choice',
  fillInTheBlank: 'Fill in the Blank',
  wordOfTheDay: 'Word of the Day',
  info: 'Info',
}

export const brainSnack = defineType({
  name: 'brainSnack',
  title: 'Brain Snack',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'question', title: 'Question Stuff'},
    {name: 'facts', title: 'Facts & Explanation'},
    {name: 'more', title: 'More stuff if needed'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'date',
      group: 'content',
    }),
    defineField({
      name: 'subjects',
      title: 'Subjects',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'snackSubject'}]}],
      validation: (Rule) => Rule.unique(),
      group: 'content',
    }),
    defineField({
      name: 'snackDiff',
      title: 'Snack Difficulty',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Easy', value: 'easy'},
          {title: 'Medium', value: 'medium'},
          {title: 'Difficult', value: 'difficult'},
          {title: 'Advanced', value: 'advanced'},
        ],
      },
      group: 'content',
    }),
    defineField({
      name: 'resident',
      title: 'Resident',
      type: 'reference',
      to: {type: 'resident'},
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'snackType',
      title: 'Snack Type',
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
      validation: (Rule) => Rule.required(),
      group: 'question',
    }),
    defineField({
      name: 'prompt',
      title: 'Prompt/Question',
      type: 'text',
      hidden: ({document}) =>
        document?.snackType == 'info' || document?.snackType == 'wordOfTheDay',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (
            context.document?.snackType === 'info' ||
            context.document?.snackType === 'wordOfTheDay'
          )
            return true
          if (!value) return 'Quiz snacks need a question'
          return true
        }),
      group: 'question',
    }),
    defineField({
      name: 'trueFalseAnswer',
      title: 'True/False answer',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'True', value: 'true'},
          {title: 'False', value: 'false'},
        ],
      },
      group: 'question',
      hidden: ({document}) => document?.snackType != 'trueFalse',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.snackType !== 'trueFalse') return true
          if (!value) return 'True/False need an answer'
          return true
        }),
    }),
    defineField({
      name: 'answers',
      title: 'Answers',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'answer',
          fields: [
            defineField({
              name: 'text',
              title: 'text',
              type: 'string',
            }),
            defineField({
              name: 'isCorrect',
              title: 'Is Correct',
              type: 'boolean',
            }),
          ],
          preview: {
            select: {
              title: 'text',
              isCorrect: 'isCorrect',
            },
            prepare({title, isCorrect}) {
              return {
                title: title,
                subtitle: isCorrect == true ? '✓ Correct' : '',
              }
            },
          },
        },
      ],
      group: 'question',
      hidden: ({document}) =>
        document?.snackType != 'multipleChoice' && document?.snackType != 'fillInTheBlank',
      validation: (Rule) =>
        Rule.custom<{isCorrect?: boolean}[]>((value, context) => {
          if (
            context.document?.snackType !== 'multipleChoice' &&
            context.document?.snackType !== 'fillInTheBlank'
          )
            return true
          if (!value || value.length < 3 || value.length > 5)
            return 'Multiple choice and Fill in the Blank needs 3 to 5 answers.'
          const count = value.filter((answer) => answer?.isCorrect === true).length
          if (count !== 1) return 'one answer must be correct.'
          return true
        }),
    }),
    defineField({
      name: 'funFactAudio',
      title: 'Fun Fact Audio',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'facts',
      hidden: ({document}) =>
        document?.snackType == 'info' || document?.snackType == 'wordOfTheDay',
    }),
    defineField({
      name: 'funFact',
      title: 'Fun Fact',
      type: 'text',
      group: 'facts',
      hidden: ({document}) =>
        document?.snackType == 'info' || document?.snackType == 'wordOfTheDay',
      validation: (Rule) => Rule.max(200).warning('Please keep facts short.'),
    }),
    defineField({
      name: 'explanation',
      title: 'Explanation of the answer',
      type: 'text',
      group: 'facts',
      hidden: ({document}) =>
        document?.snackType == 'info' || document?.snackType == 'wordOfTheDay',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (
            context.document?.snackType === 'info' ||
            context.document?.snackType === 'wordOfTheDay'
          )
            return true
          if (!value) return 'Quiz snacks need a explanation'
          return true
        }),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{type: 'block'}],
      group: 'question',
      hidden: ({document}) =>
        document?.snackType != 'info' && document?.snackType != 'wordOfTheDay',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (
            context.document?.snackType !== 'info' &&
            context.document?.snackType !== 'wordOfTheDay'
          )
            return true
          if (!value || value.length === 0) return 'Info and Word of the Day snacks need a body'
          return true
        }),
    }),
    defineField({
      name: 'moreInfo',
      title: 'More Info',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
        }),
        defineField({
          name: 'url',
          title: 'URL',
          type: 'url',
        }),
      ],
      group: 'more',
    }),
    defineField({
      name: 'snackArt',
      title: 'Snack Art (override)',
      type: 'reference',
      to: {type: 'snackArt'},
      description: 'Leave empty to use the default art for this snack type.',
      group: 'more',
    }),
  ],
  preview: {
    // plain object, sibling of fields
    select: {
      // select is also an object
      title: 'title',
      name: 'resident.name',
      media: 'resident.stamp',
      snackType: 'snackType',
    },
    prepare({title, name, media, snackType}) {
      // destructure your select keys
      const resName = name ? name : ''
      const snackTypeName = snackType ? snackTypeLabels[snackType] : ''

      return {
        title,
        subtitle: resName + ' · ' + snackTypeName,
        media,
      }
    },
  },
})
