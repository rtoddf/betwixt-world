import {defineField} from 'sanity'

export const slotsField = defineField({
  name: 'slots',
  title: 'Slots',
  type: 'array',
  group: 'slots',
  of: [
    {
      type: 'object',
      name: 'slot',
      title: 'Slot',
      fields: [
        defineField({
          name: 'columnCount',
          title: 'Column Count',
          type: 'string',
          options: {
            list: [
              {title: 'One Column', value: 'one'},
              {title: 'Two Columns', value: 'two'},
              {title: 'Three Columns', value: 'three'},
              {title: 'Four Columns', value: 'four'},
              {title: '2/3 - 1/3', value: 'twoOne'},
              {title: '1/3 - 2/3', value: 'oneTwo'},
            ],
          },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'hide',
          title: 'Hide Slot',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({
          name: 'components',
          title: 'Components',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'associationsTease',
              title: 'Associations Tease',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Associations Tease'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'audioPlayer',
              title: 'Audio Player',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Audio Player'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'brainSnack',
              title: 'Brain Snack',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Brain Snack'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'brainSnackMenu',
              title: 'Brain Snack Menu',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Brain Snack Menu'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'signComment',
                  title: 'Sign Comment',
                  description: 'Plays when someone clicks the top plank',
                  type: 'file',
                  options: {accept: '.mp3'},
                }),
                defineField({
                  name: 'signCommentCaptions',
                  title: 'Sign Comment Captions',
                  type: 'file',
                  options: {accept: '.vtt'},
                }),
              ],
            },
            {
              type: 'object',
              name: 'popQuiz',
              title: 'Pop Quiz - Brain Snacks',
              preview: {
                select: {title: 'title'},
                prepare({title}) {
                  return {title: title || 'Pop Quiz - Brain Snacks'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'quiz',
                  title: 'Quiz',
                  type: 'reference',
                  to: [{type: 'popQuiz'}],
                  validation: (Rule) => Rule.required(),
                }),
              ],
            },
            {
              type: 'object',
              name: 'cardGrid',
              title: 'Card Grid',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Card Grid'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'djsTease',
              title: 'DJs Tease',
              fields: [
                defineField({
                  name: 'eyebrowText',
                  title: 'Eyebrow Text',
                  type: 'string',
                }),
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [{type: 'block'}],
                }),
                defineField({
                  name: 'buttonText',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'buttonLink',
                  title: 'Button Link',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'etymology',
              title: 'Etymology',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Etymology'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'fieldNotesTease',
              title: 'Field Notes Tease',
              fields: [
                defineField({
                  name: 'tabText',
                  title: 'Tab Text',
                  type: 'string',
                }),
                defineField({
                  name: 'eyebrowText',
                  title: 'Eyebrow Text',
                  type: 'string',
                }),
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'image',
                  title: 'Image',
                  type: 'image',
                }),
                defineField({
                  name: 'imageAltText',
                  title: 'Image Alt Text',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [{type: 'block'}],
                  validation: (Rule) => Rule.required().max(235),
                }),
                defineField({
                  name: 'buttonText',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'disclaimerText',
                  title: 'Disclaimer Text',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'forParents',
              title: 'For Parents',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'For Parents'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'hangingCard',
              title: 'Hanging Card',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'hero',
              title: 'Hero',
              preview: {
                select: {title: 'skin'},
                prepare({title}) {
                  return {title: title || 'Hero'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                  initialValue: 'Welcome!',
                }),
                defineField({
                  name: 'lead',
                  title: 'Lead',
                  type: 'string',
                  initialValue: 'Betwixt is an imaginary world where everyone has a place.',
                }),
                defineField({
                  name: 'body',
                  title: 'Body',
                  type: 'text',
                  initialValue:
                    'Its residents are every nationality, race, religion, gender, and orientation. There are no villains, just characters doing what they were put there to do.',
                }),
                defineField({
                  name: 'handoffResident',
                  title: 'Handoff resident line',
                  type: 'string',
                  initialValue: 'Come meet the newest neighbor.',
                }),
                defineField({
                  name: 'handoffFeature',
                  title: 'Handoff feature line',
                  type: 'string',
                  initialValue: 'And there’s something new in town.',
                }),
                defineField({
                  name: 'skin',
                  title: 'Skin',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Board', value: 'board'},
                      {title: 'Fridge', value: 'fridge'},
                      {title: 'Locker', value: 'locker'},
                    ],
                  },
                  initialValue: 'board',
                }),
              ],
            },
            {
              type: 'object',
              name: 'hoodsMap',
              title: 'Hoods Map',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Hoods Map'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [{type: 'block'}],
                  validation: (Rule) => Rule.required().max(235),
                }),
              ],
            },
            {
              type: 'object',
              name: 'hoodHeader',
              title: 'Hood Header',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Hood Header'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'numberOfParas',
                  title: 'Number of Paragraphs',
                  type: 'number',
                  options: {
                    list: [
                      {title: '1', value: 1},
                      {title: '2', value: 2},
                      {title: '3', value: 3},
                      {title: '4', value: 3},
                    ],
                  },
                  initialValue: 2,
                }),
                defineField({
                  name: 'dataSource',
                  title: 'Data Source',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Random', value: 'random'},
                      {title: 'Static', value: 'static'},
                    ],
                  },
                  initialValue: 'static',
                }),
              ],
            },
            {
              type: 'object',
              name: 'pageCap',
              title: 'Page Cap',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Page Cap'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'radio',
              title: 'Radio',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'disclaimerText',
                  title: 'Disclaimer Text',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'radioTease',
              title: 'Radio Tease',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'copy',
                  title: 'Copy',
                  type: 'array',
                  of: [{type: 'block'}],
                }),
                defineField({
                  name: 'disclaimerText',
                  title: 'Disclaimer Text',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'residentArt',
              title: 'Resident Art',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Resident Art'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'residentHeader',
              title: 'Resident Header',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Resident Header'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'residentMiniBio',
              title: 'Resident Mini Bio',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Resident Mini Bio'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'residentStats',
              title: 'Resident Stats',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Resident Stats'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'shinyButton',
              title: 'Shiny Button',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Shiny Button'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'buttonText',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'buttonLink',
                  title: 'Button Link',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'shopTease',
              title: 'Shop Tease',
              fields: [
                defineField({
                  name: 'eyebrowText',
                  title: 'Eyebrow Text',
                  type: 'string',
                }),
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'image',
                  title: 'Background Image',
                  type: 'image',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [{type: 'block'}],
                  validation: (Rule) => Rule.required().max(235),
                }),
                defineField({
                  name: 'buttonPretext',
                  title: 'Button Pretext',
                  type: 'string',
                }),
                defineField({
                  name: 'buttonText',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'buttonLink',
                  title: 'Button Link',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'tetherComm',
              title: 'TetherComm',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [{type: 'block'}],
                }),
              ],
            },
            {
              type: 'object',
              name: 'textBlock',
              title: 'Text Block',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'array',
                  of: [
                    {type: 'block'},
                    {
                      type: 'image',
                      options: {hotspot: true},
                      fields: [
                        defineField({
                          name: 'float',
                          title: 'Float',
                          type: 'string',
                          options: {
                            list: [
                              {title: 'None', value: 'none'},
                              {title: 'Left', value: 'left'},
                              {title: 'Right', value: 'right'},
                            ],
                          },
                          initialValue: 'none',
                        }),
                        defineField({
                          name: 'size',
                          title: 'Size',
                          type: 'string',
                          options: {
                            list: [
                              {title: 'X-Small', value: 'xsmall'},
                              {title: 'Small', value: 'small'},
                              {title: 'Medium', value: 'medium'},
                              {title: 'Lage', value: 'large'},
                            ],
                          },
                          initialValue: 'medium',
                        }),
                        defineField({
                          name: 'dropshadow',
                          title: 'Dropshadow',
                          type: 'boolean',
                          initialValue: false,
                        }),
                      ],
                    },
                  ],
                }),
              ],
            },
            {
              type: 'object',
              name: 'tile',
              title: 'Tile',
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'dataSource',
                  title: 'Data Source',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Random', value: 'random'},
                      {title: 'Static', value: 'static'},
                    ],
                  },
                  initialValue: 'random',
                }),
              ],
            },
            {
              type: 'object',
              name: 'tileGrid',
              title: 'Tile Grid',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Tile Grid'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'translator',
              title: 'Translator',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Translator'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
              ],
            },
            {
              type: 'object',
              name: 'videoTease',
              title: 'Video Tease',
              preview: {
                select: {title: 'headline'},
                prepare({title}) {
                  return {title: title || 'Video Tease'}
                },
              },
              fields: [
                defineField({
                  name: 'headline',
                  title: 'Headline',
                  type: 'string',
                }),
                defineField({
                  name: 'disclaimerText',
                  title: 'Disclaimer Text',
                  type: 'string',
                }),
              ],
            },
          ],
        }),
      ],
    },
  ],
})
