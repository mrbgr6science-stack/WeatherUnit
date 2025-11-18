import { Lesson } from '../types/course';

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Lesson 1: Weather vs Climate',
    subtitle: 'Understanding the difference between daily weather and long-term climate patterns',
    vocabulary: ['Weather', 'Climate', 'Temperature', 'Precipitation', 'Atmosphere'],
    content: [
      'Weather is the day-to-day condition of the atmosphere.',
      'Climate is the average weather of a place over a long period of time (usually 30 years or more).',
      'Examples of weather events: rainfall today, sunny morning, windy afternoon.',
      'Examples of climate descriptions: tropical climate, desert climate, temperate climate.'
    ],
    activities: [
      {
        type: 'sort-match',
        title: 'Sort Weather vs Climate',
        description: 'Drag each card to the correct category: Weather or Climate',
        data: {
          items: [
            { id: 1, text: 'Sunny morning', category: 'weather' },
            { id: 2, text: 'Tropical region', category: 'climate' },
            { id: 3, text: 'Rainfall today', category: 'weather' },
            { id: 4, text: 'Desert conditions', category: 'climate' },
            { id: 5, text: 'Windy afternoon', category: 'weather' },
            { id: 6, text: 'Temperate zone', category: 'climate' }
          ]
        }
      },
      {
        type: 'text-input',
        title: 'Compare and Reflect',
        description: "Compare today's weather with the general climate of your area. Write 2-3 sentences."
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is weather?',
        type: 'multiple-choice',
        options: [
          'The average conditions over 30 years',
          'The day-to-day condition of the atmosphere',
          'Only temperature measurements',
          'The climate of a region'
        ],
        correctAnswer: 1
      },
      {
        id: 'q2',
        question: 'What is climate?',
        type: 'multiple-choice',
        options: [
          'Today\'s temperature',
          'This week\'s forecast',
          'The average weather over a long period',
          'Only rainfall amounts'
        ],
        correctAnswer: 2
      },
      {
        id: 'q3',
        question: 'Which is an example of weather?',
        type: 'multiple-choice',
        options: [
          'Desert climate',
          'Tropical region',
          'Rainfall today',
          'Temperate zone'
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 2,
    title: 'Lesson 2: Understanding Humidity',
    subtitle: 'Learning about water vapour in the air and how it affects us',
    vocabulary: ['Humidity', 'Water vapour', 'Evaporation', 'Relative humidity'],
    content: [
      'Humidity is the amount of water vapour in the air.',
      'Relative humidity explains how full the air is with water vapour.',
      'High humidity = air feels damp and sticky.',
      'Low humidity = air feels dry.'
    ],
    activities: [
      {
        type: 'scenario',
        title: 'Humidity Scenarios',
        description: 'Read each scenario and decide if it describes high or low humidity',
        data: {
          scenarios: [
            { id: 1, text: 'The air feels sticky and your clothes take forever to dry', answer: 'high' },
            { id: 2, text: 'Your skin feels dry and lips are chapped', answer: 'low' },
            { id: 3, text: 'Windows fog up easily and everything feels damp', answer: 'high' },
            { id: 4, text: 'Towels dry quickly after washing', answer: 'low' }
          ]
        }
      },
      {
        type: 'text-input',
        title: 'Define Humidity',
        description: 'Write a one-sentence definition of humidity in your own words.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is humidity?',
        type: 'multiple-choice',
        options: [
          'The temperature of the air',
          'The amount of water vapour in the air',
          'The speed of the wind',
          'The amount of rainfall'
        ],
        correctAnswer: 1
      },
      {
        id: 'q2',
        question: 'How does high humidity make the air feel?',
        type: 'multiple-choice',
        options: [
          'Cold and crisp',
          'Damp and sticky',
          'Dry and comfortable',
          'Windy and cool'
        ],
        correctAnswer: 1
      },
      {
        id: 'q3',
        question: 'What happens when humidity is low?',
        type: 'multiple-choice',
        options: [
          'Air feels sticky',
          'More rainfall occurs',
          'Air feels dry',
          'Temperatures increase'
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 3,
    title: 'Lesson 3: How Humidity Influences Weather',
    subtitle: 'Exploring the connection between humidity and weather patterns',
    vocabulary: ['Cloud formation', 'Condensation', 'Rainfall', 'Heat index'],
    content: [
      'High humidity can increase cloud formation and rainfall.',
      'Humid air holds heat, making temperatures feel warmer.',
      'During high humidity, the chance of thunderstorms increases.',
      'Low humidity can lead to clearer skies and cooler-feeling air.'
    ],
    activities: [
      {
        type: 'diagram',
        title: 'Humidity and Weather Connection',
        description: 'Draw or arrange the sequence: High Humidity → Clouds Form → Rain Falls',
        data: {
          steps: [
            'High humidity in the air',
            'Water vapour condenses',
            'Clouds form',
            'Rain falls'
          ]
        }
      },
      {
        type: 'text-input',
        title: 'Predict the Weather',
        description: 'If the humidity reading is very high (90%), what kind of weather would you expect? Explain in 2-3 sentences.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What can high humidity lead to?',
        type: 'multiple-choice',
        options: [
          'Clear skies and sunshine',
          'Cloud formation and rainfall',
          'Colder temperatures',
          'Strong winds'
        ],
        correctAnswer: 1
      },
      {
        id: 'q2',
        question: 'Why does humid air make temperatures feel warmer?',
        type: 'multiple-choice',
        options: [
          'Humid air blocks the sun',
          'Humid air holds heat',
          'Humid air moves faster',
          'Humid air is lighter'
        ],
        correctAnswer: 1
      },
      {
        id: 'q3',
        question: 'What weather is more likely with low humidity?',
        type: 'multiple-choice',
        options: [
          'Heavy rainfall',
          'Thunderstorms',
          'Clearer skies',
          'Fog formation'
        ],
        correctAnswer: 2
      }
    ]
  }
];
