export interface PlumbingIssues {
  title: string;
  image: string;
  description: string[];
};

// Plumbing data
export const Plumbing :PlumbingIssues[] = [
  {
    title: 'Plumbing Issues',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Fixing leaky faucets and pipes',
      'Unclogging drains and toilets',
      'Installing or replacing sinks, faucets, and showerheads',
      'Repairing or replacing toilets',
      'Installing or repairing water heaters'
    ]
  },
  {
    title: 'Electrical Repairs',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Fixing faulty switches and outlets',
      'Replacing light fixtures and ceiling fans',
      'Installing new electrical outlets and dimmers',
      'Troubleshooting and repairing wiring issues',
      'Mounting TVs and managing cables'
    ]
  },
  {
    title: 'Carpentry & Woodwork',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Repairing or installing doors and locks',
      'Fixing or assembling furniture',
      'Building or repairing cabinets and shelves',
      'Installing curtain rods and blinds',
      'Repairing wooden floors'
    ]
  },
  {
    title: 'Painting & Wall Repairs',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Touch-up painting and full room painting',
      'Patching holes and cracks in walls',
      'Wallpaper installation or removal',
      'Installing decorative wall panels'
    ]
  },
  {
    title: 'General Repairs & Maintenance',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Fixing loose or broken tiles',
      'Repairing drywall damage',
      'Replacing or repairing window screens',
      'Lubricating and fixing squeaky doors',
      'Weatherproofing windows and doors'
    ]
  },
  {
    title: 'Outdoor & Miscellaneous Repairs',
    image: 'https://images.app.goo.gl/7ANnqdQxoKJdmagy5',
    description: [
      'Installing or repairing gates and fences',
      'Assembling outdoor furniture',
      'Fixing or replacing outdoor lighting',
      'Minor landscaping and garden maintenance',
      'Cleaning and repairing gutters'
    ]
  }
];
