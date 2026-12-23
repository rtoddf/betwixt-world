import {defineField, defineType, type ValidationContext} from 'sanity'

// Counts the live Brain Snacks that match this quiz's settings.
// Both validation rules call this.
async function countMatches(context: ValidationContext) {
  // The whole quiz as it stands in the editor right now
  const doc = context.document as {
    subjects?: {_ref: string}[]
    difficulties?: string[]
    residents?: {_ref: string}[]
  }

  // A client that can query from inside Studio
  const client = context.getClient({apiVersion: '2025-01-01'})

  // Turn the subject references into a plain list of ids
  const subjects = (doc.subjects ?? []).map((s) => s._ref)
  const difficulties = doc.difficulties ?? []
  const residents = (doc.residents ?? []).map((r) => r._ref)

  return client.fetch<number>(
    `count(*[
      _type == "brainSnack"
      && !(_id in path("drafts.**"))
      && published <= now()
      && snackType in ["trueFalse", "multipleChoice", "fillInTheBlank"]
      && (count($subjects) == 0 || count(subjects[@._ref in $subjects]) > 0)
      && (count($difficulties) == 0 || snackDiff in $difficulties)
      && (count($residents) == 0 || resident._ref in $residents)
    ])`,
    {subjects, difficulties, residents},
  )
}

export const popQuiz = defineType({
  name: 'popQuiz',
  title: 'Pop Quiz',
  type: 'document',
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
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'date',
    }),
    defineField({
      name: 'difficulties',
      title: 'Difficulties',
      description: "If a difficulty isn't chosen, questions will be all difficulties.",
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Easy', value: 'easy'},
          {title: 'Medium', value: 'medium'},
          {title: 'Difficult', value: 'difficult'},
          {title: 'Advanced', value: 'advanced'},
        ],
      },
    }),
    defineField({
      name: 'subjects',
      title: 'Subjects',
      description: "If a subject isn't chosen, questions will be all subjects.",
      type: 'array',
      of: [{type: 'reference', to: [{type: 'snackSubject'}]}],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'residents',
      title: 'Residents',
      description: 'If no residents are chosen, questions will be from all residents.',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'resident'}]}],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'host',
      title: 'Host',
      type: 'reference',
      to: [{type: 'club'}, {type: 'neighborhood'}],
    }),
    defineField({
      name: 'questionCount',
      title: 'Question Count',
      type: 'number',
      description: 'How many questions in this quiz?',
      validation: (Rule) => [
        // Your original rule, unchanged
        Rule.required().integer().min(5).max(20),

        // Error: nothing matches at all
        Rule.custom(async (_value, context) => {
          const found = await countMatches(context)
          return found > 0 ? true : 'No Brain Snacks match these subjects and difficulties.'
        }),

        // Warning: some match, but fewer than the count
        Rule.custom(async (value, context) => {
          if (!value) return true
          const found = await countMatches(context)
          return found >= value
            ? true
            : `Only ${found} Brain Snacks match. The quiz will be ${found} questions, not ${value}.`
        }).warning(),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
