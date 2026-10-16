/** EDIT BEFORE LAUNCH. Never assert qualifications or coverage without evidence. */
export const site = {
  brand: 'Hearth & Flow',
  shortName: 'Hearth & Flow',
  descriptor: 'PLUMBING / HEATING / GAS',
  tagline: 'The essential things, exceptionally done.',
  // Leave unknown contact fields empty. The UI then routes to the enquiry form.
  phone: '',
  email: '',
  area: 'Service locations confirmed on enquiry',
  base: 'United Kingdom',
  // Fill only AFTER actual register verification. Do not show fabricated badges.
  gasSafeRegistration: '',
  legalBusinessName: '',
  registeredAddress: '',
  companyNumber: '',
  privacyEmail: '',
  workingHours: 'Appointments arranged following enquiry',
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Pay', to: '/pay' },
    { label: 'Policies', to: '/policies' }
  ]
}

export const services = [
  {
    id:'plumbing', n:'01', name:'Plumbing repairs', category:'water', short:'The problem found. The fix explained. Your home back on track.',
    description:'Support for leaks, faulty taps, toilets, pipework, water pressure issues and everyday plumbing faults. We start with the cause, not a quick cosmetic fix.',
    scope:['Leak diagnosis and repair','Taps, toilets and fixtures','Water-pressure issues','Pipework and fittings'], tag:'WATER SYSTEMS'
  },
  {
    id:'heating', n:'02', name:'Heating & hot water', category:'heat', short:'Comfort engineered into the everyday.',
    description:'Enquiries for radiators, hot-water concerns, central-heating performance and system improvements. Gas-connected work is subject to verified Gas Safe qualifications.',
    scope:['Radiators and valves','Hot-water faults','Heating performance checks','System upgrade guidance'], tag:'HOME COMFORT'
  },
  {
    id:'gas', n:'03', name:'Gas services', category:'heat', short:'Safety and proper process before anything else.',
    description:'Enquiries concerning gas appliances, servicing, safety checks and installation work. Gas work must only be accepted by appropriately Gas Safe registered engineers.',
    scope:['Gas-appliance enquiries','Boiler servicing enquiries','Landlord gas-safety enquiries','Gas installation planning'], tag:'QUALIFIED GAS WORK ONLY'
  },
  {
    id:'bathrooms', n:'04', name:'Bathrooms & upgrades', category:'water', short:'Functional details. Beautifully resolved.',
    description:'From fixture replacement and concealed plumbing to the water side of a bathroom renovation, we can discuss the scope and coordinate next steps.',
    scope:['Fixture and tap replacement','Shower and bath plumbing','Concealed pipework','Refurbishment planning'], tag:'INSTALLATIONS'
  },
  {
    id:'drainage', n:'05', name:'Drainage & blockages', category:'water', short:'Get things moving properly again.',
    description:'Help with slow drains, recurring blockages, waste-pipe faults and drainage concerns. The first step is understanding the problem and appropriate access.',
    scope:['Blocked waste outlets','Slow-flow investigation','Waste-pipe repairs','Preventive recommendations'], tag:'FLOW & DRAINAGE'
  },
  {
    id:'property', n:'06', name:'Property maintenance', category:'property', short:'A considered approach to keeping buildings working.',
    description:'Planned plumbing and heating support enquiries for landlords, letting agents and small commercial properties, subject to capacity and scope.',
    scope:['Landlord and agent enquiries','Maintenance planning','Multiple-property requests','Condition and repair advice'], tag:'PROPERTY CARE'
  }
] as const

export const questions = [
  { q:'Can you give me a price before visiting?', a:'Describe the issue and include the property location. We can explain the next step and whether a remote estimate is appropriate. Final cost depends on assessment, scope and any agreed parts or additional work.' },
  { q:'Do you cover my postcode?', a:'Send your postcode through the contact form. Coverage and appointment availability will be confirmed before any commitment.' },
  { q:'Can you carry out gas work?', a:'Gas work in the UK requires an appropriately Gas Safe registered engineer, qualified for the appliance and task. Request and verify the individual engineer’s credentials before work begins. Gas services must not be represented as available until the company confirms its registration and competent personnel.' },
  { q:'Can I pay by card or Bacs?', a:'For agreed invoices, Stripe Checkout offers card and Bacs Direct Debit. Bacs is available up to £10,000; larger amounts continue by card. Never pay unless you have an authentic payment reference and agreed amount.' },
  { q:'What should I do if I smell gas?', a:'Do not wait for an online reply. In Great Britain call the National Gas Emergency Service on 0800 111 999. Avoid electrical switches and flames; ventilate and leave the building if necessary.' }
]
