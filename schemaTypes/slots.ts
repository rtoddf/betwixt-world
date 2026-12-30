import {defineField} from 'sanity'
import {componentsField, stackBlock} from './components'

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
          ...componentsField,
          of: [...componentsField.of, stackBlock],
        }),
      ],
    },
  ],
})
