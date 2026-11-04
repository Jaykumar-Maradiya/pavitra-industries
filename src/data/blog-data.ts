import { img } from './site-data';

export type BlogCategory =
  | 'Electric Motor Knowledge'
  | 'Vibratory Motor Knowledge'
  | 'Industrial Applications'
  | 'Buying & Technical Guides';

export type BlogContentBlock = {
  heading?: string;
  subheading?: string;
  paragraphs?: string[];
  items?: string[];
  specs?: [string, string][];
  callout?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  image: string;
  tableOfContents: { id: string; title: string }[];
  blocks: BlogContentBlock[];
  relatedProductSlugs: string[];
  relatedBlogSlugs: string[];
  faqIds: string[];
  isLegacy?: boolean;
};

export const blogCategories: BlogCategory[] = [
  'Electric Motor Knowledge',
  'Vibratory Motor Knowledge',
  'Industrial Applications',
  'Buying & Technical Guides',
];

export const allBlogPosts: BlogPost[] = [
  // ==========================================
  // Category 1: Electric Motor Knowledge
  // ==========================================
  {
    slug: 'complete-guide-to-industrial-electric-motors',
    title: 'Complete Guide to Industrial Electric Motors: Types, Applications and Selection',
    metaTitle: 'Complete Guide to Industrial Electric Motors: Types, Specs & Selection',
    metaDescription: 'Comprehensive industrial electric motor guide by Pavitra Industries. Learn working principles, squirrel cage induction motors, brake motors, frame sizes & selection.',
    excerpt: 'An in-depth engineering guide to industrial electric motors in India, covering three-phase squirrel cage designs, brake motors, frame standards, and motor sizing.',
    category: 'Electric Motor Knowledge',
    publishedAt: '2026-10-15',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--Peach-Modern-New-Product-Skincare-Instagram-Post-6.webp',
    tableOfContents: [
      { id: 'what-is-industrial-electric-motor', title: 'What is an Industrial Electric Motor?' },
      { id: 'core-operating-principles', title: 'Core Operating Principles & Electromagnetic Induction' },
      { id: 'primary-types-of-industrial-motors', title: 'Primary Types of Industrial Electric Motors' },
      { id: 'frame-sizes-and-mounting-standards', title: 'Frame Sizes & Mounting Standards (IS & IEC)' },
      { id: 'selection-criteria-for-plant-engineers', title: 'Selection Criteria for Industrial Buyers' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'What is an Industrial Electric Motor?',
        paragraphs: [
          'An industrial electric motor is an electromechanical prime mover that converts three-phase or single-phase alternating current into rotational kinetic energy to drive continuous mechanical loads in manufacturing plants, processing facilities, and heavy infrastructure.',
          'At Pavitra Industries, based in Ahmedabad, Gujarat, industrial electric motors are engineered to meet demanding duty cycles (S1 continuous duty), high starting torques, and stringent energy efficiency guidelines under Indian standard IS:12615 and international standard IEC 60034.',
        ],
        callout: 'Industrial electric motors account for more than 65% of all electrical energy consumed in Indian manufacturing facilities. Selecting energy-efficient designs yields massive long-term operating cost savings.',
      },
      {
        heading: 'Core Operating Principles & Electromagnetic Induction',
        paragraphs: [
          'Industrial AC induction motors operate on Faraday’s law of electromagnetic induction and Lorentz force. When three-phase balanced AC voltages are applied to distributed stator windings, a uniform rotating magnetic field (RMF) is established at synchronous speed (Ns = 120 · f / P).',
          'This rotating flux cuts the stationary conductors of the squirrel cage rotor, inducing electromotive force and high circulating currents. The interaction between the rotor currents and stator magnetic flux produces rotational torque that drives the mechanical output shaft.',
        ],
        specs: [
          ['Operating Voltage', '415V ±10%, 50 Hz, 3-Phase (Custom 220V/380V/460V on request)'],
          ['Frequency Range', '50 Hz / 60 Hz suitable for inverter duty'],
          ['Efficiency Classes', 'Standard, High Efficiency (IE2), Premium Efficiency (IE3)'],
          ['Enclosure Type', 'TEFC (Totally Enclosed Fan Cooled), IP55 / IP65'],
        ],
      },
      {
        heading: 'Primary Types of Industrial Electric Motors',
        paragraphs: [
          'Different manufacturing processes require specific electrical and mechanical characteristics:',
        ],
        items: [
          'Three-Phase Squirrel Cage Induction Motors: The workhorse of Indian industry, delivering 0.25 HP to 75 HP for pumps, compressors, fans, and heavy production lines.',
          'Single-Phase Electric Motors: Operating on 230V power for agricultural, commercial workshop, and light industrial equipment up to 5 HP.',
          'AC/DC Electromagnetic Brake Motors: Featuring fail-safe spring-loaded brakes that arrest rotor rotation instantly when power is cut, critical for hoists and cranes.',
          'Cooling Tower Motors: Epoxy-coated flange motors with Class F insulation and IP55/IP65 moisture sealing for humid evaporative environments.',
          'Vibratory & Unbalance Motors: Fitted with adjustable eccentric weights to generate controlled centrifugal force for vibrating screens and conveyors.',
        ],
      },
      {
        heading: 'Frame Sizes & Mounting Standards (IS & IEC)',
        paragraphs: [
          'Pavitra Industries manufactures motors compliant with standard frame designations from 63 up to 225M/L. Adhering to IS:1231, IS:2223, and IEC 60072 ensures direct mechanical interchangeability.',
          'Standard mounting arrangements include B3 (foot mounted for baseplates), B5 (flange mounted for direct gearbox bolting), B14 (face mounted with tapped holes for compact machinery), and B35 (foot-cum-flange mounted for heavy belt or direct drives).',
        ],
      },
      {
        heading: 'Selection Criteria for Industrial Buyers',
        paragraphs: [
          'To select the correct motor, plant engineers must assess full-load torque, starting torque ratio, thermal ambient conditions, ingress protection requirements against dust and slurry, and duty cycle (S1 continuous vs S4 intermittent starting).',
          'Consulting with an established manufacturer like Pavitra Industries guarantees that electrical insulation, bearing ratings, and dynamic balancing match exact plant demands.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'single-phase-electric-motor', 'ac-dc-brake-motors', 'cooling-tower-motor'],
    relatedBlogSlugs: [
      'understanding-ac-induction-motors',
      'how-to-choose-the-right-electric-motor',
      'single-phase-vs-three-phase-electric-motors',
      'common-electric-motor-problems-and-troubleshooting',
      'how-to-select-motor-hp-rpm-voltage-mounting-type',
    ],
    faqIds: ['gen-01', 'gen-02', 'gen-03', 'prod-3ph-01', 'prod-3ph-02'],
  },

  {
    slug: 'single-phase-vs-three-phase-electric-motors',
    title: 'Single Phase vs Three Phase Electric Motors: Differences, Selection and Applications',
    metaTitle: 'Single Phase vs Three Phase Motors: Differences & Comparison Guide',
    metaDescription: 'Detailed engineering comparison between single phase and three phase electric motors. Learn differences in torque, wiring, efficiency, applications & cost.',
    excerpt: 'Explore the key technical and operational differences between single-phase and three-phase electric motors to choose the right power system for your equipment.',
    category: 'Electric Motor Knowledge',
    publishedAt: '2026-10-18',
    readTime: '7 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--Peach-Modern-New-Product-Skincare-Instagram-Post-10.jpg',
    tableOfContents: [
      { id: 'direct-comparison-overview', title: 'Single Phase vs Three Phase: Direct Overview' },
      { id: 'how-power-delivery-differs', title: 'Electrical Power Delivery & Rotating Fields' },
      { id: 'starting-torque-and-capacitors', title: 'Starting Torque Mechanisms & Capacitors' },
      { id: 'efficiency-and-operational-costs', title: 'Energy Efficiency & Operational Costs' },
      { id: 'application-suitability', title: 'Which Motor is Right for Your Plant?' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Single Phase vs Three Phase: Direct Overview',
        paragraphs: [
          'The primary difference between single-phase and three-phase electric motors lies in the type of electrical power supply, torque generation characteristics, and operating efficiency. Three-phase motors use three sinusoidal AC waveforms separated by 120 electrical degrees to generate a naturally rotating magnetic field without requiring starting switches or capacitors.',
          'Single-phase motors operate on a single AC voltage wave (typically 230V in India). Because a single wave produces an alternating but non-rotating magnetic field, auxiliary windings and starting capacitors are required to initiate rotor rotation.',
        ],
      },
      {
        heading: 'Electrical Power Delivery & Rotating Fields',
        paragraphs: [
          'In a three-phase system, power delivered is constant (P = √3 · V · I · cos φ). This steady power transmission eliminates the torque pulsations characteristic of single-phase circuits, resulting in quieter running, less vibration, and significantly longer mechanical bearing life.',
          'Single-phase motors experience power pulsations twice per electrical cycle (100 Hz on 50 Hz power grids), which generates slight acoustic hum and higher mechanical vibration compared to three-phase counterparts.',
        ],
        specs: [
          ['Voltage Standard', 'Single Phase: 230V | Three Phase: 415V (50 Hz)'],
          ['Power Range at Pavitra', 'Single Phase: 0.25 to 5 HP | Three Phase: 0.25 to 75 HP'],
          ['Starting Torque', 'Single Phase: Moderate to High (with CSCR) | Three Phase: High naturally'],
          ['Inverter (VFD) Suitability', 'Single Phase: Limited | Three Phase: Full compatibility'],
        ],
      },
      {
        heading: 'Starting Torque Mechanisms & Capacitors',
        paragraphs: [
          'Pavitra Industries manufactures single-phase motors in Capacitor-Start Induction-Run (CSIR) and Capacitor-Start Capacitor-Run (CSCR) configurations. A centrifugal switch disconnects the high-capacity starting capacitor once the rotor accelerates to approximately 75% of synchronous speed.',
          'Three-phase motors require no internal centrifugal switches or electrolytic capacitors, making them structurally more rugged and virtually maintenance-free for decades under continuous industrial operation.',
        ],
      },
      {
        heading: 'Energy Efficiency & Operational Costs',
        paragraphs: [
          'Three-phase motors achieve higher efficiency (IE2 and IE3 standards under IS:12615), typically converting 85% to 94% of input electrical power into mechanical shaft power depending on horsepower. Single-phase motors typically range between 68% and 82% efficiency.',
          'For commercial and industrial installations where motors operate more than 8 hours daily, three-phase motors deliver substantially lower electricity bills that quickly recover the cost of three-phase electrical infrastructure.',
        ],
      },
      {
        heading: 'Which Motor is Right for Your Plant?',
        paragraphs: [
          'Choose single-phase motors for localized equipment where three-phase power lines are unavailable, such as small agricultural water pumps, portable air compressors, light machine shops, and food retail equipment under 5 HP.',
          'Choose three-phase induction motors for all industrial machinery, factory conveyors, heavy-duty processing equipment, and continuous-duty plant operations exceeding 3 HP.',
        ],
      },
    ],
    relatedProductSlugs: ['single-phase-electric-motor', 'three-phase-induction-motor', 'bench-polisher-machine', 'bench-grinder-machine'],
    relatedBlogSlugs: [
      'complete-guide-to-industrial-electric-motors',
      'how-to-choose-the-right-electric-motor',
      'understanding-ac-induction-motors',
      'common-electric-motor-problems-and-troubleshooting',
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
    ],
    faqIds: ['gen-04', 'prod-1ph-01', 'prod-1ph-02', 'prod-1ph-03', 'prod-3ph-01'],
  },

  {
    slug: 'how-to-choose-the-right-electric-motor',
    title: 'How to Choose the Right Electric Motor for Industrial Applications',
    metaTitle: 'How to Choose the Right Industrial Electric Motor: Step-by-Step Sizing',
    metaDescription: 'Step-by-step engineering selection guide for industrial electric motors. Learn how to calculate HP, select RPM, verify voltage, mounting, and IP protection.',
    excerpt: 'A practical technical guide for plant engineers and procurement managers on sizing, selecting, and specifying the ideal electric motor for any industrial drive.',
    category: 'Electric Motor Knowledge',
    publishedAt: '2026-10-22',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--Peach-Modern-New-Product-Skincare-Instagram-Post-3.webp',
    tableOfContents: [
      { id: 'understanding-load-requirements', title: '1. Sizing Load Torque & Horsepower' },
      { id: 'selecting-operating-speed-and-poles', title: '2. Selecting Operating Speed & Pole Count' },
      { id: 'evaluating-environmental-conditions', title: '3. Evaluating Ambient Temperature & Ingress (IP)' },
      { id: 'choosing-mounting-and-frame-standards', title: '4. Frame Size & Mechanical Mounting Selection' },
      { id: 'duty-cycle-and-thermal-rating', title: '5. Duty Cycle (S1 to S8) & Insulation Class' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: '1. Sizing Load Torque & Horsepower',
        paragraphs: [
          'To select the correct industrial electric motor, start by calculating the continuous running torque and starting torque required by the driven equipment. Motor power in kilowatts is calculated as kW = (Torque in Nm · RPM) / 9550, or in horsepower as HP = (Torque in lb-ft · RPM) / 5252.',
          'Never oversize a motor excessively. Operating an oversized motor below 50% rated load causes poor operating power factor, increased reactive current penalties, and lower electrical efficiency.',
        ],
      },
      {
        heading: '2. Selecting Operating Speed & Pole Count',
        paragraphs: [
          'AC motor speed is governed by supply frequency and stator winding poles. At the Indian standard 50 Hz frequency:',
        ],
        items: [
          '2-Pole (3000 RPM Synchronous / ~2880 RPM Full Load): Centrifugal water pumps, blowers, high-speed polishers.',
          '4-Pole (1500 RPM Synchronous / ~1440 RPM Full Load): The most common industrial speed for gearboxes, machine tools, and belt conveyors.',
          '6-Pole (1000 RPM Synchronous / ~960 RPM Full Load): Heavy slurry pumps, cooling tower fans, large blowers.',
          '8-Pole (750 RPM Synchronous / ~720 RPM Full Load): Low-speed high-torque agitators and specialized screening equipment.',
        ],
      },
      {
        heading: '3. Evaluating Ambient Temperature & Ingress (IP)',
        paragraphs: [
          'Standard industrial motors are rated for 40°C ambient temperature. In regions like Ahmedabad, Gujarat where ambient temperatures can reach 45°C to 50°C during summer, motors should incorporate Class F or Class H insulation to maintain safe operating temperature margins.',
          'For dusty flour mills, cement plants, or washdown food processing areas, specify IP55 or IP65 sealed enclosures with non-contact labyrinth oil seals to prevent bearing contamination.',
        ],
      },
      {
        heading: '4. Frame Size & Mechanical Mounting Selection',
        paragraphs: [
          'Determine the mounting arrangement needed for your machinery chassis: B3 foot mounted for standard bedplates, B5 flange mounted for direct bolting to reduction gearboxes, or B14 face mounted for space-constrained assemblies.',
          'Pavitra Industries manufactures motors across standard frame sizes 63 to 225M/L, ensuring direct dimensional compatibility with standard coupling halves and pulleys.',
        ],
      },
      {
        heading: '5. Duty Cycle (S1 to S8) & Insulation Class',
        paragraphs: [
          'Under IEC 60034-1, motors are classified from S1 (continuous running duty) up to S8 (intermittent periodic duty with speed changes). Most manufacturing equipment runs on continuous S1 duty.',
          'Applications with frequent start-stop cycles or electrical braking require heavy-duty thermal sizing or AC/DC electromagnetic brake motors to avoid excessive thermal winding stress.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'custmize-motor', 'ac-dc-brake-motors', 'single-phase-electric-motor'],
    relatedBlogSlugs: [
      'complete-guide-to-industrial-electric-motors',
      'how-to-select-motor-hp-rpm-voltage-mounting-type',
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
      'understanding-ac-induction-motors',
      'common-electric-motor-problems-and-troubleshooting',
    ],
    faqIds: ['gen-05', 'gen-06', 'buy-01', 'buy-02', 'prod-3ph-01'],
  },

  {
    slug: 'understanding-ac-induction-motors',
    title: 'Understanding AC Induction Motors: Working Principle, Efficiency & Industrial Applications',
    metaTitle: 'Understanding AC Induction Motors: Principles, IE Efficiency & Uses',
    metaDescription: 'Master the working principle of AC induction motors. Understand rotating magnetic fields, slip, rotor construction, IE2/IE3 energy efficiency & industrial uses.',
    excerpt: 'An authoritative technical guide explaining how AC induction motors work, rotor slip mechanics, stator winding designs, and IS:12615 energy efficiency standards.',
    category: 'Electric Motor Knowledge',
    publishedAt: '2026-10-25',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--Peach-Modern-New-Product-Skincare-Instagram-Post-4.webp',
    tableOfContents: [
      { id: 'introduction-to-induction-motors', title: 'What is an AC Induction Motor?' },
      { id: 'rotating-magnetic-field-mechanics', title: 'Rotating Magnetic Field & Faraday’s Induction' },
      { id: 'rotor-slip-and-torque-speed-curve', title: 'Rotor Slip and the Torque-Speed Characteristic' },
      { id: 'energy-efficiency-classes-ie2-ie3', title: 'Energy Efficiency Classes (IE2 and IE3)' },
      { id: 'industrial-applications-across-india', title: 'Industrial Applications Across Indian Manufacturing' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'What is an AC Induction Motor?',
        paragraphs: [
          'An AC induction motor (asynchronous motor) is an electric motor in which the electric current in the rotor needed to produce torque is obtained entirely by electromagnetic induction from the magnetic field of the stator winding, eliminating the need for mechanical slip rings or brushes.',
          'Because of their rugged brushless construction, high power-to-weight ratio, and ability to operate reliably in harsh industrial environments, squirrel cage induction motors represent the dominant prime mover in Indian manufacturing.',
        ],
      },
      {
        heading: 'Rotating Magnetic Field & Faraday’s Induction',
        paragraphs: [
          'When three-phase currents pass through distributed stator coils spaced 120 mechanical degrees apart around the stator bore, they create a magnetic field that rotates at synchronous speed: Ns = 120 · f / P.',
          'At 50 Hz, a 4-pole motor produces an RMF spinning at exactly 1500 RPM. This field cuts across the aluminum or copper rotor bars, inducing high rotor currents and an opposing rotor magnetic field that generates electromagnetic torque.',
        ],
      },
      {
        heading: 'Rotor Slip and the Torque-Speed Characteristic',
        paragraphs: [
          'An induction motor can never run at synchronous speed; if it did, the rotor conductors would remain stationary relative to the rotating magnetic flux, zero voltage would be induced, and torque would drop to zero.',
          'The difference between synchronous speed and actual rotor speed is called rotor slip: Slip (%) = ((Ns - N) / Ns) · 100. Standard industrial induction motors operate at 2% to 5% slip at full rated load.',
        ],
        specs: [
          ['Stator Core Material', 'Low-loss Cold Rolled Non-Grain Oriented (CRNGO) silicon steel'],
          ['Rotor Construction', 'Pressure die-cast high-conductivity aluminum squirrel cage'],
          ['Winding Wire', 'Class F / Class H dual-coated enameled copper wire (IS:13730)'],
          ['Dynamic Balancing', 'Conforming to IS:12075 grade G2.5 for minimal operational vibration'],
        ],
      },
      {
        heading: 'Energy Efficiency Classes (IE2 and IE3)',
        paragraphs: [
          'Under Bureau of Energy Efficiency (BEE) guidelines and IS:12615, industrial motors in India are classified into efficiency tiers: IE1 (Standard), IE2 (High Efficiency), and IE3 (Premium Efficiency).',
          'Pavitra Industries manufactures IE2 and IE3 motors featuring optimized stator slot designs, thinner core laminations to reduce eddy current losses, and high copper slot fill factors, reducing lifetime electricity operating costs by 3% to 7%.',
        ],
      },
      {
        heading: 'Industrial Applications Across Indian Manufacturing',
        paragraphs: [
          'From industrial chemical pump drives in Dahej to textile machinery in Surat and heavy machine tool manufacturing in Ahmedabad, AC induction motors provide the dependable foundation for continuous industrial productivity.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'custmize-motor', 'cooling-tower-motor', 'ac-dc-brake-motors'],
    relatedBlogSlugs: [
      'complete-guide-to-industrial-electric-motors',
      'how-to-choose-the-right-electric-motor',
      'single-phase-vs-three-phase-electric-motors',
      'common-electric-motor-problems-and-troubleshooting',
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
    ],
    faqIds: ['gen-01', 'gen-05', 'gen-08', 'prod-3ph-03', 'prod-3ph-04'],
  },

  // ==========================================
  // Category 2: Vibratory Motor Knowledge
  // ==========================================
  {
    slug: 'vibratory-motor-full-guide-to-working-specifications-uses',
    title: 'Choosing the Best Vibratory Motor Supplier in India: A Closer Look at Pavitra Industries',
    metaTitle: 'Choosing the Best Vibratory Motor Supplier in India: Pavitra Industries',
    metaDescription: 'Explore Pavitra Industries’ commitment to quality, engineering excellence, and customer trust as a premier vibratory motor supplier in India.',
    excerpt: 'In the dynamic world of electric motors, Pavitra Industries stands out as a leading manufacturer in India, committed to innovation, quality, and sustainability.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2025-05-10',
    readTime: '5 min read',
    author: 'Pavitra Industries Editorial',
    image: '2025-05--pavitra-social-media-8.webp',
    tableOfContents: [
      { id: 'introduction-to-pavitra-industries', title: 'Introduction to Pavitra Industries' },
      { id: 'quality-and-innovation', title: 'Quality and Innovation' },
      { id: 'commitment-to-sustainability', title: 'Commitment to Sustainability' },
    ],
    blocks: [
      {
        heading: 'Introduction to Pavitra Industries',
        paragraphs: [
          'In the dynamic world of electric motors, Pavitra Industries stands out as a leading manufacturer in India. With a strong commitment to innovation and quality, the company has established itself as a reliable partner for various industries. Understanding the significance of electric motors in modern technology, Pavitra Industries has focused on producing products that meet the highest standards.',
        ],
      },
      {
        heading: 'Quality and Innovation',
        paragraphs: [
          'Pavitra Industries prioritizes quality in every product it manufactures. Each electric motor produced undergoes rigorous testing to ensure durability and efficiency. The company also invests in research and development to advance its technology, ensuring that their offerings remain competitive and in line with global standards. This dedication to quality and innovation makes Pavitra Industries a trusted name among Indian manufacturers.',
        ],
      },
      {
        heading: 'Commitment to Sustainability',
        paragraphs: [
          'Moreover, Pavitra Industries understands the importance of sustainability in today\'s industrial landscape. The company utilizes eco-friendly materials and efficient production processes, striving to reduce its carbon footprint. By aligning its manufacturing practices with environmental concerns, Pavitra Industries not only enhances its brand reputation but also contributes positively to the community and the planet.',
          'In conclusion, Pavitra Industries exemplifies excellence in electric motor manufacturing in India. Through its commitment to quality, innovation, and sustainability, the company is well-positioned to continue its leadership role in the industry. Whether for domestic or international markets, Pavitra Industries is synonymous with reliability and performance in electric motors.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'three-phase-induction-motor', 'custmize-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'complete-guide-to-industrial-electric-motors',
      'how-to-choose-the-right-vibratory-motor',
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-01', 'vib-05', 'buy-02', 'prod-unb-01', 'gen-02'],
    isLegacy: true,
  },
  {
    slug: 'what-is-a-vibratory-motor-working-principle-types-applications',
    title: 'What Is a Vibratory Motor? Working Principle, Types and Industrial Applications',
    metaTitle: 'What Is a Vibratory Motor? Working Principle, Types & Applications',
    metaDescription: 'Complete engineering guide to vibratory motors by Pavitra Industries. Learn working principle, unbalance centrifugal force, mounting types, and screening uses.',
    excerpt: 'Understand how vibratory motors convert rotational power into controlled centrifugal oscillation using eccentric masses for screens, feeders, and conveyors.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-10-27',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--WhatsApp-Image-2025-06-10-at-09.33.53_bf3a650f.jpg',
    tableOfContents: [
      { id: 'what-is-a-vibratory-motor', title: 'What is an Industrial Vibratory Motor?' },
      { id: 'working-principle-and-centrifugal-force', title: 'Working Principle: Centrifugal Force Formula' },
      { id: 'key-types-of-vibratory-motors', title: 'Key Types of Vibratory Motors' },
      { id: 'bearing-and-structural-engineering', title: 'Heavy-Duty Bearing & Structural Design' },
      { id: 'industrial-screening-and-conveying-uses', title: 'Industrial Screening & Conveying Applications' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'What is an Industrial Vibratory Motor?',
        paragraphs: [
          'An industrial vibratory motor (also known as an unbalance motor or vibro motor) is a specialized electrical drive engineered to produce continuous high-force mechanical oscillations rather than smooth rotational torque.',
          'Manufactured in Ahmedabad by Pavitra Industries, vibratory motors feature adjustable semi-circular eccentric counterweights secured on both shaft projections, generating centrifugal forces from 10 kgf in micro series up to 12,000 kgf in heavy quarry drives.',
        ],
        callout: 'Unlike standard electric motors where rotor imbalance is strictly prevented, vibratory motors intentionally utilize engineered mass eccentricity to generate powerful, controlled sinusoidal forces.',
      },
      {
        heading: 'Working Principle: Centrifugal Force Formula',
        paragraphs: [
          'As the high-tensile alloy rotor shaft spins, the offset center of gravity of the eccentric weights creates a revolving outward radial force governed by the centrifugal force formula:',
          'F = m · r · ω²',
          'Where F is centrifugal force in Newtons, m is the total unbalance mass (kg), r is the distance from the shaft rotational axis to the center of mass of the weights (eccentric radius in meters), and ω is angular velocity in radians per second (ω = 2π · RPM / 60).',
        ],
        specs: [
          ['Centrifugal Force Range', '0 to 12,000 kgf (customizable up to 100% dial setting)'],
          ['Synchronous Speeds', '3000 RPM (2-pole), 1500 RPM (4-pole), 1000 RPM (6-pole), 750 RPM (8-pole)'],
          ['Insulation Class', 'Class F (155°C) or Class H (180°C) vacuum impregnated'],
          ['Bearings', 'Heavy-duty NJ cylindrical roller bearings with C3/C4 clearance'],
        ],
      },
      {
        heading: 'Key Types of Vibratory Motors',
        paragraphs: [
          'Pavitra Industries manufactures a comprehensive range of vibratory motors adapted to specific machinery kinematics:',
        ],
        items: [
          'Foot-Mounted Unbalance Motors: Standard base-mounted units bolted to side plates of vibrating screens and linear conveyors.',
          'Top Flange Vibratory Motors: Machined upper flange for mounting directly below vertical screening vessels and bin dischargers.',
          'Center Flange Vibratory Motors: Central mounting ring located at the motor’s center of gravity for multi-deck circular gyro separators.',
          'Double Flange Vibratory Motors: Heavy-duty dual flanges on both ends of the casing for high-tonnage mining dewatering screens.',
          'Micro Vibratory Motors: Ultra-compact 15W to 120W units for small dosing chutes, packaging machines, and hoppers.',
        ],
      },
      {
        heading: 'Heavy-Duty Bearing & Structural Design',
        paragraphs: [
          'Because vibratory motor bearings endure immense cyclic radial acceleration (often exceeding 30g to 50g), conventional ball bearings would fail within hours. Pavitra vibratory motors incorporate heavy-duty NJ cylindrical roller bearings with machined brass cages, precision-machined ductile cast iron bearing housings, and high-temperature synthetic vibration grease.',
        ],
      },
      {
        heading: 'Industrial Screening & Conveying Applications',
        paragraphs: [
          'Vibratory motors are the primary drive unit for vibrating screens, foundry knockout grids, material compaction tables, rotary vibro sieves, grain cleaners, chemical classification decks, and dewatering screens across India.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'top-flange-vibratory-motors', 'center-flange-vibratory-motor', 'micro-vibratory-motor'],
    relatedBlogSlugs: [
      'how-to-choose-the-right-vibratory-motor',
      'unbalance-vibratory-motors-working-principle-applications',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-01', 'vib-02', 'vib-05', 'vib-06', 'prod-unb-01'],
  },

  {
    slug: 'how-to-choose-the-right-vibratory-motor',
    title: 'How to Choose the Right Vibratory Motor for Industrial Applications',
    metaTitle: 'How to Choose the Right Vibratory Motor: Sizing, Force & RPM Guide',
    metaDescription: 'Step-by-step engineering guide to selecting vibratory motors. Learn how to calculate required centrifugal force, choose RPM/pole count & mounting types.',
    excerpt: 'Learn the exact engineering methodology to calculate centrifugal force, choose between 2/4/6/8 poles, and select the best vibratory motor for your screening deck.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-10-30',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-11--1000040086-1024x1024.jpg',
    tableOfContents: [
      { id: 'calculating-total-vibrating-mass', title: '1. Calculating Total Dynamic Vibrating Weight' },
      { id: 'determining-required-centrifugal-force', title: '2. Sizing Centrifugal Force (G-Force Calculation)' },
      { id: 'selecting-vibratory-motor-rpm', title: '3. Selecting Vibration Frequency (RPM / Pole Count)' },
      { id: 'mounting-style-foot-vs-flange', title: '4. Choosing Mounting Configuration (Foot vs Flange)' },
      { id: 'twin-motor-linear-synchronization', title: '5. Single Motor vs Synchronized Twin Motor Drives' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: '1. Calculating Total Dynamic Vibrating Weight',
        paragraphs: [
          'Selecting the right vibratory motor requires calculating the total vibrating weight (W_total), which is the sum of: (1) Empty machine structure weight (screen box, mesh frames, clamping bars), (2) Motor weight itself, and (3) Maximum material weight present on the deck during full-load operation (typically 15% to 25% of bed material load depending on flow velocity).',
        ],
      },
      {
        heading: '2. Sizing Centrifugal Force (G-Force Calculation)',
        paragraphs: [
          'Industrial vibration processes require a specific acceleration factor (G-force, where 1g = 9.81 m/s²):',
          '• Material Conveying & Feeding: 3.0g to 4.5g',
          '• Standard Screening & Sizing: 4.0g to 5.5g',
          '• Heavy Dewatering & Slurry Separation: 5.0g to 7.0g',
          '• Bulk Compaction Tables: 2.0g to 3.5g',
          'Total Centrifugal Force required is calculated as: F_req (kgf) = Total Vibrating Weight (kg) · Desired Acceleration Factor (g).',
        ],
      },
      {
        heading: '3. Selecting Vibration Frequency (RPM / Pole Count)',
        paragraphs: [
          'Vibration frequency directly dictates stroke displacement amplitude. At constant G-force, lower RPM motors produce higher stroke amplitude, whereas higher RPM motors produce lower stroke amplitude at high frequency:',
        ],
        items: [
          '3000 RPM (2-Pole): High frequency, fine stroke (0.5 to 1.5 mm). Ideal for fine powder sieving (< 1mm mesh), electrostatic precipitator hoppers, and small micro-feeders.',
          '1500 RPM (4-Pole): Medium frequency, moderate stroke (2 to 4 mm). The universal standard for general vibrating screens, aggregate sizing (2mm to 20mm), and intermediate conveyors.',
          '1000 RPM (6-Pole): Low frequency, large stroke (4 to 8 mm). Essential for coarse stone screening (> 20mm), foundry shakeout grids, and heavy mining dewatering.',
          '750 RPM (8-Pole): Very low frequency, maximum stroke (7 to 12 mm). Used for high-tonnage bulk silo bin discharging and large-particle aggregate handling.',
        ],
      },
      {
        heading: '4. Choosing Mounting Configuration (Foot vs Flange)',
        paragraphs: [
          'Choose Foot-Mounted motors (B3) for traditional inclined screens and horizontal feeders where motors mount on rigid transverse cross-beams.',
          'Choose Center Flange or Top Flange motors for circular gyro separators, vertical screening columns, or hopper bottoms where radial multi-plane or pure vertical vibration is required without bulky structural brackets.',
        ],
      },
      {
        heading: '5. Single Motor vs Synchronized Twin Motor Drives',
        paragraphs: [
          'A single centrally placed motor creates circular or elliptical motion, which requires an inclined deck (typically 15° to 20° slope) to move material forward via gravity.',
          'Twin synchronized counter-rotating motors generate pure linear straight-line vibration at a 45° angle, permitting completely horizontal deck installations with zero incline while conveying material reliably.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'double-flange-vibratory-motor', 'center-flange-vibratory-motor', 'top-flange-vibratory-motors'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'unbalance-vibratory-motors-working-principle-applications',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-03', 'vib-04', 'vib-05', 'prod-unb-03', 'prod-unb-05'],
  },

  {
    slug: 'unbalance-vibratory-motors-working-principle-applications',
    title: 'Unbalance Vibratory Motors: Working Principle, Applications and Centrifugal Force Control',
    metaTitle: 'Unbalance Vibratory Motors: Working Principle & Force Adjustment',
    metaDescription: 'Detailed technical guide on unbalance vibratory motors. Learn how eccentric counterweights generate force, step-by-step force adjustment & maintenance.',
    excerpt: 'Master the mechanics of unbalance vibratory motors: counterweight kinematics, centrifugal force calculations, symmetrical adjustments, and screening uses.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-11-01',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--WhatsApp-Image-2025-06-10-at-09.41.19_134e14e7.jpg',
    tableOfContents: [
      { id: 'unbalance-mechanism-kinematics', title: 'Kinematics of Unbalance Rotors' },
      { id: 'centrifugal-force-control-mechanism', title: 'Centrifugal Force Control & Weight Adjustment' },
      { id: 'symmetrical-alignment-rules', title: 'Critical Rule: Symmetrical Weight Alignment' },
      { id: 'electrical-and-mechanical-specifications', title: 'Electrical & Mechanical Specifications' },
      { id: 'common-industrial-applications', title: 'Key Industrial Applications' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Kinematics of Unbalance Rotors',
        paragraphs: [
          'An unbalance vibratory motor operates by intentionally displacing the mechanical center of mass away from the geometric axis of shaft rotation. When the rotor turns at angular velocity ω, the radial acceleration of this eccentric mass produces a rotating centrifugal vector that transmits dynamic energy into the motor housing and mounting chassis.',
          'Pavitra Industries engineers unbalance motors with oversized forged alloy steel shafts (40CrMo) designed to endure continuous alternating cyclic bending and shear stresses without metal fatigue.',
        ],
      },
      {
        heading: 'Centrifugal Force Control & Weight Adjustment',
        paragraphs: [
          'Each shaft extension carries two eccentric mass blocks: a keyed fixed inner weight and a slotted adjustable outer weight. By rotating the outer weight relative to the fixed weight, the composite unbalance mass vector can be modulated from 0% (weights 180° opposed, cancelling net force) to 100% (weights aligned, maximum force output).',
        ],
        items: [
          'Step 1: Isolate and lockout electrical power to ensure absolute safety.',
          'Step 2: Unbolt and remove the sheet steel weight protective cowls from both ends.',
          'Step 3: Loosen the high-tensile clamp bolts holding the movable weight.',
          'Step 4: Rotate the outer weight until the pointer matches the target percentage graduation on the dial.',
          'Step 5: Retighten clamping bolts to rated torque specifications and replace cowls securely.',
        ],
      },
      {
        heading: 'Critical Rule: Symmetrical Weight Alignment',
        paragraphs: [
          'Both the drive-end (DE) and non-drive-end (NDE) eccentric weights MUST be adjusted to the exact same percentage setting. Asymmetrical weight settings generate intense torsional twisting moments along the motor casing, resulting in rapid bearing seizure, high winding operating currents, and structural fatigue fracture.',
        ],
        callout: 'Always verify that percentage markings on both ends are identical before re-energizing the motor.',
      },
      {
        heading: 'Electrical & Mechanical Specifications',
        paragraphs: [
          'Pavitra unbalance vibratory motors operate on standard 415V, 3-Phase, 50 Hz power with Class F or H insulation, IP65 dust-tight washdown sealing, and cast iron body housings built to absorb heavy mechanical shock loads.',
        ],
      },
      {
        heading: 'Key Industrial Applications',
        paragraphs: [
          'Unbalance vibratory motors power quarry stone screens, foundry mold compaction tables, grain pre-cleaners, plastic pellet classifiers, dewatering screens, and bulk discharge hoppers throughout India.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'top-flange-vibratory-motors', 'center-flange-vibratory-motor', 'double-flange-vibratory-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-vibratory-motor',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-01', 'vib-02', 'prod-unb-01', 'prod-unb-02', 'prod-unb-04'],
  },

  {
    slug: 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
    title: 'Top Flange vs Center Flange vs Double Flange Vibratory Motors: Complete Engineering Comparison',
    metaTitle: 'Top Flange vs Center Flange vs Double Flange Vibratory Motors',
    metaDescription: 'Engineering comparison of Top Flange, Center Flange & Double Flange vibratory motors by Pavitra Industries. Learn mounting differences, kinematics & uses.',
    excerpt: 'A comprehensive technical comparison of flanged vibratory motor configurations: mounting orientations, structural kinematics, force transfer, and machine selection.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-11-03',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2026-02--Center-Flange-Vibratory-Motor.png',
    tableOfContents: [
      { id: 'why-flange-mounting-matters', title: 'Why Flange Configuration Matters in Vibro Equipment' },
      { id: 'top-flange-vibratory-motors-analysis', title: 'Top Flange Vibratory Motors: Features & Applications' },
      { id: 'center-flange-vibratory-motors-analysis', title: 'Center Flange Vibratory Motors: 3D Gyro Sieves' },
      { id: 'double-flange-vibratory-motors-analysis', title: 'Double Flange Vibratory Motors: Heavy-Duty Mining' },
      { id: 'comparative-engineering-matrix', title: 'Engineering Comparison Matrix' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Why Flange Configuration Matters in Vibro Equipment',
        paragraphs: [
          'In vibratory process machinery, how dynamic centrifugal forces transfer from the motor into the screening structure dictates screening efficiency, frame stress, and maintenance frequency. Different machine designs require distinct flange mounting locations relative to the center of gravity.',
        ],
      },
      {
        heading: 'Top Flange Vibratory Motors: Features & Applications',
        paragraphs: [
          'Top Flange Vibratory Motors feature an integral circular mounting flange machined on the upper casing. They bolt directly to the underside of vertical screening chambers, concrete pipe compaction molds, or hopper cones.',
          'Benefits include minimal lateral structural footprint, direct vertical force transmission without complex cantilever brackets, and ease of bottom weight adjustment.',
        ],
      },
      {
        heading: 'Center Flange Vibratory Motors: 3D Gyro Sieves',
        paragraphs: [
          'Center Flange Vibratory Motors have their mounting flange positioned exactly at the center of gravity of the motor casing. This allows the motor to be suspended vertically within the center of circular gyro screens and rotary vibro sieves.',
          'By positioning top and bottom eccentric weights above and below the center flange at specific phase lead angles (e.g. 35° or 70°), the motor generates three-dimensional wave motion (vertical lift, radial expansion, and tangential spiral travel) essential for fine powder sieving.',
        ],
      },
      {
        heading: 'Double Flange Vibratory Motors: Heavy-Duty Mining',
        paragraphs: [
          'Double Flange Vibratory Motors feature dual heavy-duty mounting flanges on both ends of the cylindrical casing. This dual-support architecture anchors the motor across two parallel structural cross-beams, distributing intense centrifugal forces up to 12,000 kgf evenly.',
          'This eliminates casing flexing and prevents localized high-stress concentrations in heavy quarry screens and aggregate dewatering tables.',
        ],
        specs: [
          ['Top Flange Force Range', '150 kgf to 8,000 kgf | 0.25 HP to 10 HP'],
          ['Center Flange Force Range', '200 kgf to 5,000 kgf | 0.25 HP to 5 HP (Gyro screens)'],
          ['Double Flange Force Range', '1,000 kgf to 12,000 kgf | 1.0 HP to 10 HP (Heavy mining)'],
          ['Ingress Sealing', 'IP55 standard, IP65 washdown compliant with oil-resistant O-rings'],
        ],
      },
      {
        heading: 'Engineering Comparison Matrix',
        paragraphs: [
          'Selecting between flange types depends on your machine layout: use Center Flange for circular rotary sieves (18" to 72"), Top Flange for vertical discharge bins and hopper agitators, and Double Flange for heavy-duty linear quarry dewatering decks.',
        ],
      },
    ],
    relatedProductSlugs: ['top-flange-vibratory-motors', 'center-flange-vibratory-motor', 'double-flange-vibratory-motor', 'sepration-vibrator-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-vibratory-motor',
      'unbalance-vibratory-motors-working-principle-applications',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-07', 'prod-tpf-01', 'prod-dbf-01', 'prod-cnf-01', 'prod-sep-01'],
  },

  {
    slug: 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    title: 'How Vibratory Motors Are Used in Vibrating Screens, Feeders and Conveyors',
    metaTitle: 'Vibratory Motors in Vibrating Screens, Feeders & Conveyors Guide',
    metaDescription: 'Discover how vibratory motors drive industrial vibrating screens, vibro feeders & conveyors. Learn linear vs circular motion, deck angles & material handling.',
    excerpt: 'An industrial engineering guide on implementing vibratory motors on vibrating screens, electromagnetic feeders, circular sieves, and bulk material conveyors.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-11-04',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--PAVITRA-WEB-.pdf-1-e1750307939391.png',
    tableOfContents: [
      { id: 'vibratory-equipment-principles', title: 'Principles of Vibratory Bulk Material Handling' },
      { id: 'vibrating-screens-and-sieves', title: 'Vibrating Screens & Multi-Deck Classification' },
      { id: 'vibratory-feeders-and-hopper-discharge', title: 'Vibratory Feeders & Controlled Hopper Discharge' },
      { id: 'horizontal-vibrating-conveyors', title: 'Vibrating Conveyors: Twin Motor Linear Drive' },
      { id: 'optimizing-throw-angle-and-stroke', title: 'Optimizing Throw Angle & Stroke for Material Types' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Principles of Vibratory Bulk Material Handling',
        paragraphs: [
          'Vibratory material handling relies on imparting repetitive micro-hops to bulk solids. By applying controlled cyclical acceleration greater than gravity (typically 3g to 6g) at an angle of 30° to 45° to the conveyor or screen surface, material briefly detaches and hops forward during each oscillation cycle.',
          'This frictionless micro-hopping motion enables rapid conveying of abrasive ores, hot foundry sands, fragile chemical granules, and wet food products without mechanical dragging belts or internal chains.',
        ],
      },
      {
        heading: 'Vibrating Screens & Multi-Deck Classification',
        paragraphs: [
          'On vibrating screens, vibratory motors fluidize the incoming material bed. Finer particles rapidly stratify downward through the voids between coarse lumps to contact the screen cloth, maximizing passing efficiency.',
          'Multi-deck screens powered by Pavitra 4-pole (1500 RPM) or 6-pole (1000 RPM) unbalance vibratory motors achieve clean multi-fraction separation of crushed stone, silica sand, coal, and agricultural grains.',
        ],
      },
      {
        heading: 'Vibratory Feeders & Controlled Hopper Discharge',
        paragraphs: [
          'Vibratory pan feeders positioned beneath bulk storage silos prevent material bridging and ratholing. Adjusting the motor eccentric weights provides precise volumetric feed regulation to downstream crushers, ball mills, or packaging scales.',
        ],
      },
      {
        heading: 'Vibrating Conveyors: Twin Motor Linear Drive',
        paragraphs: [
          'By mounting two identical Pavitra unbalance motors with opposing shaft rotation on a conveyor trough, their lateral force vectors cancel each other out while their vertical and longitudinal vectors combine, generating straight-line linear throw.',
          'Linear conveyors can convey materials horizontally, gently elevate solids up slopes up to 10°, and handle temperatures exceeding 300°C that would destroy rubber conveyor belts.',
        ],
      },
      {
        heading: 'Optimizing Throw Angle & Stroke for Material Types',
        paragraphs: [
          'Fine powders require smaller stroke (1 to 2 mm) at high frequency (3000 RPM) to prevent aeration fluidization. Coarse aggregates and sticky damp clays require large stroke amplitudes (5 to 8 mm) at 1000 RPM to break surface tension and prevent mesh blinding.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'sepration-vibrator-motor', 'center-flange-vibratory-motor', 'double-flange-vibratory-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-vibratory-motor',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'applications-of-vibratory-motors-in-construction-mining-food-processing',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['vib-03', 'vib-04', 'prod-sep-01', 'prod-sep-02', 'prod-unb-05'],
  },

  {
    slug: 'vibratory-motor-maintenance-guide',
    title: 'Vibratory Motor Maintenance: Tips to Improve Performance and Service Life',
    metaTitle: 'Vibratory Motor Maintenance Guide: Bearings, Lubrication & Inspection',
    metaDescription: 'Essential maintenance guide for industrial vibratory motors. Learn bearing greasing intervals, bolt torque specs, cable relief & troubleshooting tips.',
    excerpt: 'Comprehensive preventive maintenance protocol for industrial vibratory motors to avoid costly downtime, bearing burnouts, and terminal cable fatigue.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2026-11-04',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--2.jpg',
    tableOfContents: [
      { id: 'why-vibratory-motors-need-rigorous-care', title: 'The Severe Operating Conditions of Vibro Motors' },
      { id: 'mounting-bolt-torque-verification', title: '1. Mounting Fastener Torque & Nord-Lock Washers' },
      { id: 'precision-bearing-lubrication-protocols', title: '2. Precision Bearing Re-Greasing Protocols' },
      { id: 'power-cable-looping-and-terminal-sealing', title: '3. Power Cable Loop Relief & Terminal Box Sealing' },
      { id: 'routine-preventive-maintenance-checklist', title: '4. Routine Daily & Monthly Inspection Checklist' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'The Severe Operating Conditions of Vibro Motors',
        paragraphs: [
          'Because vibratory motors operate under continuous severe cyclical G-forces, preventive maintenance requirements are substantially more demanding than standard electric motors. Even slightly loose mounting bolts or improper bearing grease can cause catastrophic motor destruction in a matter of days.',
        ],
      },
      {
        heading: '1. Mounting Fastener Torque & Nord-Lock Washers',
        paragraphs: [
          'More than 70% of early vibratory motor failures stem from loose base mounting bolts. When a bolt loosens, the motor body hammers against the mounting plate, creating uncontrolled resonant shock waves that shatter feet castings and destroy bearings.',
          'Always use high-tensile Grade 8.8 or 10.9 bolts with Nord-Lock wedge-locking washers. Torque all bolts using a calibrated torque wrench: 85 Nm for M12, 210 Nm for M16, and 410 Nm for M20 bolts. Check bolt torque after the first 2 hours, 24 hours, and weekly thereafter.',
        ],
      },
      {
        heading: '2. Precision Bearing Re-Greasing Protocols',
        paragraphs: [
          'Vibratory motor bearings require special synthetic high-temperature lithium-complex or polyurea grease with high base oil viscosity and extreme pressure (EP) additives.',
          'Never over-grease. Over-filling bearing cavities causes severe churning friction, leading to operating temperatures exceeding 120°C and thermal bearing seizure. Adhere to the relubrication intervals specified on the Pavitra motor nameplate (typically every 1000 to 1500 running hours with 15g to 40g per bearing).',
        ],
      },
      {
        heading: '3. Power Cable Loop Relief & Terminal Box Sealing',
        paragraphs: [
          'Supply cables connected to vibrating motors must be formed into a generous hanging drip loop (minimum 300mm to 500mm bend radius) before being secured to stationary structures. This loop absorbs continuous mechanical flexing and prevents cable copper conductor fatigue fracture.',
          'Ensure heavy-duty rubber cable glands are tightly compressed and terminal box neoprene gaskets are perfectly seated to preserve IP65 dust and moisture isolation.',
        ],
      },
      {
        heading: '4. Routine Daily & Monthly Inspection Checklist',
        paragraphs: [
          'Daily: Listen for abnormal bearing grinding sounds, observe vibration uniformity, and check for excessive material buildup on motor cooling fins.',
          'Monthly: Verify mounting bolt torque with a torque wrench, check terminal wire crimps, measure full-load operating current against nameplate FLA, and record housing temperature with an infrared thermometer (maximum allowable housing temperature: 85°C).',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'double-flange-vibratory-motor', 'center-flange-vibratory-motor', 'top-flange-vibratory-motors'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-vibratory-motor',
      'unbalance-vibratory-motors-working-principle-applications',
      'common-electric-motor-problems-and-troubleshooting',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    ],
    faqIds: ['vib-06', 'vib-08', 'buy-03', 'prod-unb-04', 'prod-dbf-05'],
  },

  // ==========================================
  // Category 3: Industrial Applications
  // ==========================================
  {
    slug: 'applications-of-vibratory-motors-in-construction-mining-food-processing',
    title: 'Applications of Vibratory Motors in Construction, Mining and Food Processing Industries',
    metaTitle: 'Applications of Vibratory Motors: Construction, Mining & Food',
    metaDescription: 'Explore industrial applications of vibratory motors in Indian construction, mining, quarrying, food processing & pharmaceuticals by Pavitra Industries.',
    excerpt: 'Discover how vibratory motors enhance productivity across concrete construction, quarry stone screening, mineral processing, and food ingredient grading.',
    category: 'Industrial Applications',
    publishedAt: '2026-11-04',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--Untitled-design-54.webp',
    tableOfContents: [
      { id: 'vibratory-solutions-across-sectors', title: 'Industrial Diversity of Vibratory Motors' },
      { id: 'construction-and-precast-concrete', title: '1. Construction, Precast Concrete & Needle Pokers' },
      { id: 'mining-quarries-and-aggregate-plants', title: '2. Mining, Quarry Crushing & Mineral Classification' },
      { id: 'food-processing-spices-and-grain-milling', title: '3. Food Processing, Spices & Grain Cleaning' },
      { id: 'pharmaceutical-and-chemical-sieving', title: '4. Pharmaceutical & Chemical Powder Separation' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Industrial Diversity of Vibratory Motors',
        paragraphs: [
          'Vibratory motors are indispensable across diverse manufacturing sectors. By transforming raw electrical energy into directed mechanical oscillations, they automate bulk material movement, eliminate manual material handling bottlenecks, and dramatically enhance product quality.',
        ],
      },
      {
        heading: '1. Construction, Precast Concrete & Needle Pokers',
        paragraphs: [
          'In construction and infrastructure development across India, Pavitra Needle Vibrator Motors and external unbalance shutter vibrators are essential for structural RCC placement. High-frequency vibration liquefies stiff concrete batches, ensuring dense packing around complex rebar cages and eliminating honeycombing voids.',
          'In precast concrete yards, compaction tables driven by unbalance vibrators produce uniform architectural concrete panels, railway sleepers, and high-strength concrete pipes.',
        ],
      },
      {
        heading: '2. Mining, Quarry Crushing & Mineral Classification',
        paragraphs: [
          'Quarry crushing plants rely on Pavitra heavy-duty double flange and foot-mounted unbalance motors to power coarse scalping screens, intermediate stone sizing decks, and quarry sand dewatering tables.',
          'Operating under abrasive stone dust and outdoor rain, our IP65-sealed motors with Class H insulation provide uninterrupted 24/7 aggregate production for highway and civil infrastructure projects.',
        ],
      },
      {
        heading: '3. Food Processing, Spices & Grain Milling',
        paragraphs: [
          'In food processing, hygiene and accurate grading are paramount. Pavitra separation vibrator motors power circular gyro sieves that grade spices, wheat flour, pulse fractions, sugar crystals, and edible seeds.',
          'Washdown-ready casings and smooth exterior surfaces prevent food particle accumulation and comply with food processing plant cleanliness standards.',
        ],
      },
      {
        heading: '4. Pharmaceutical & Chemical Powder Separation',
        paragraphs: [
          'Pharmaceutical manufacturing requires contamination-free classification of active pharmaceutical ingredients (APIs), excipients, and tablet granules. Pavitra Center Flange Gyro Motors provide gentle 3D multi-plane stratification, screening fine powders through ultra-fine 400-mesh wire cloth without particle degradation.',
        ],
      },
    ],
    relatedProductSlugs: ['needle-vibrator-motors', 'sepration-vibrator-motor', 'center-flange-vibratory-motor', 'unbalance-vibratory-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
      'how-to-choose-the-right-vibratory-motor',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['prod-ndl-01', 'prod-sep-03', 'prod-cnf-04', 'prod-unb-05', 'vib-03'],
  },

  {
    slug: 'how-to-select-the-right-motor-for-cooling-tower-applications',
    title: 'How to Select the Right Motor for Cooling Tower Applications: Humidity, Ingress & Enclosure Guide',
    metaTitle: 'Cooling Tower Motor Selection Guide: IP55, Epoxy & Moisture Protection',
    metaDescription: 'Technical engineering guide to selecting cooling tower motors by Pavitra Industries. Learn about 100% humidity resistance, epoxy coatings, IP55 sealing & fan loads.',
    excerpt: 'Detailed technical guide on selecting robust cooling tower motors engineered to survive 100% relative humidity, chemical water treatment, and vertical fan thrusts.',
    category: 'Industrial Applications',
    publishedAt: '2026-11-04',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--mechanical-dimensions.jpg',
    tableOfContents: [
      { id: 'the-harsh-cooling-tower-environment', title: 'The Harsh Environment Inside Cooling Towers' },
      { id: 'enclosure-sealing-and-ip-ratings', title: '1. Enclosure Sealing & Ingress Protection (IP55/IP65)' },
      { id: 'moisture-proof-windings-and-insulation', title: '2. Vacuum Pressure Impregnation & Class F/H Windings' },
      { id: 'corrosion-resistant-coatings-and-hardware', title: '3. Epoxy Polyurethane Coatings & Stainless Fasteners' },
      { id: 'shaft-mounting-and-aerodynamic-fan-loads', title: '4. Vertical Shaft Down (V1) Mounting & Aerodynamic Thrust' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'The Harsh Environment Inside Cooling Towers',
        paragraphs: [
          'Cooling tower motors operate directly inside a continuous warm, saturated fog of 100% relative humidity containing evaporated biocides, corrosion inhibitors, and dissolved mineral salts. Standard industrial electric motors deployed in this environment experience rapid insulation breakdown and bearing corrosion within months.',
          'Pavitra Industries engineers dedicated Cooling Tower Motors from 0.5 HP to 30 HP specifically designed to deliver trouble-free multi-year service inside industrial evaporative cooling towers.',
        ],
      },
      {
        heading: '1. Enclosure Sealing & Ingress Protection (IP55/IP65)',
        paragraphs: [
          'Our cooling tower motors feature precision-machined IP55 or IP65 sealed cast-iron frames. Dual-lip fluoroelastomer V-ring shaft slingers prevent water creeping along the rotating shaft into the front bearing cavity.',
          'Terminal boxes are sealed with non-hygroscopic neoprene compression gaskets, and brass condensation drain plugs allow internal moisture release during seasonal temperature cycling.',
        ],
      },
      {
        heading: '2. Vacuum Pressure Impregnation & Class F/H Windings',
        paragraphs: [
          'Motor stator windings utilize dual-coated modified polyester copper wire with a polyamide-imide topcoat. Stators undergo multiple vacuum-pressure impregnation (VPI) cycles with thermosetting Class F or H epoxy resins, sealing all interstitial winding voids against moisture ingress.',
        ],
      },
      {
        heading: '3. Epoxy Polyurethane Coatings & Stainless Fasteners',
        paragraphs: [
          'Casing exteriors receive a high-build zinc chromate primer followed by chemical-resistant epoxy polyurethane topcoats. All external casing bolts, terminal studs, and grease fittings are manufactured from corrosion-proof 304 or 316 stainless steel to eliminate rust seizure.',
        ],
      },
      {
        heading: '4. Vertical Shaft Down (V1) Mounting & Aerodynamic Thrust',
        paragraphs: [
          'Most cooling towers utilize B5 flange or V1 vertical shaft-down installations with direct-driven multi-blade axial fans. Pavitra motors include heavy-duty preloaded deep groove ball bearings designed to absorb both radial aerodynamic side loads and continuous downward axial fan blade thrust.',
          'An integrated galvanized rain canopy (cowling hood) shields the top bearing assembly from cascading water during pump shutdown periods.',
        ],
      },
    ],
    relatedProductSlugs: ['cooling-tower-motor', 'three-phase-induction-motor', 'custmize-motor'],
    relatedBlogSlugs: [
      'complete-guide-to-industrial-electric-motors',
      'understanding-ac-induction-motors',
      'how-to-choose-the-right-electric-motor',
      'common-electric-motor-problems-and-troubleshooting',
      'how-to-select-motor-hp-rpm-voltage-mounting-type',
    ],
    faqIds: ['prod-clt-01', 'prod-clt-02', 'prod-clt-03', 'prod-clt-04', 'prod-clt-05'],
  },

  {
    slug: 'common-electric-motor-problems-and-troubleshooting',
    title: 'Common Electric Motor Problems and How to Troubleshoot Them: Overheating, Vibration & Electrical Faults',
    metaTitle: 'Common Electric Motor Problems & Troubleshooting: Industrial Guide',
    metaDescription: 'Troubleshoot electric motor failures with Pavitra Industries guide. Diagnose overheating, excessive vibration, bearing noise, tripping & single-phasing.',
    excerpt: 'An essential diagnostic troubleshooting guide for plant maintenance engineers: root causes of overheating, bearing noise, single phasing, and tripping.',
    category: 'Industrial Applications',
    publishedAt: '2026-11-04',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-06--3.jpg',
    tableOfContents: [
      { id: 'systematic-motor-troubleshooting', title: 'A Systematic Diagnostic Approach' },
      { id: 'motor-overheating-causes-and-fixes', title: '1. Motor Overheating: Causes & Remedial Actions' },
      { id: 'excessive-mechanical-vibration', title: '2. Excessive Vibration & Unbalance Diagnostics' },
      { id: 'bearing-failure-and-acoustic-signatures', title: '3. Bearing Noise, Lubrication & Failure Modes' },
      { id: 'electrical-tripping-and-single-phasing', title: '4. Electrical Tripping, Breaker Faults & Single Phasing' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'A Systematic Diagnostic Approach',
        paragraphs: [
          'When an industrial motor experiences unexpected operational faults, unmethodical component swapping creates unnecessary plant downtime. A structured diagnostic methodology examining electrical supply parameters, thermal signatures, and mechanical alignment quickly pinpoints root failure mechanisms.',
        ],
      },
      {
        heading: '1. Motor Overheating: Causes & Remedial Actions',
        paragraphs: [
          'Operating temperature directly determines winding insulation lifespan. Every 10°C rise above rated thermal limits halves winding life expectancy.',
        ],
        items: [
          'Voltage Fluctuations: Check incoming supply voltage. Voltages exceeding ±10% nominal 415V cause excessive magnetic core saturation or elevated stator current draw.',
          'Three-Phase Voltage Imbalance: A mere 2% voltage unbalance between phases generates reverse rotating magnetic fields that induce dramatic rotor heating and 15% to 20% current unbalance.',
          'Airflow Restrictions: Clean clogged fan cowls and remove thick industrial dust blankets that insulate motor heat dissipation fins.',
          'Mechanical Overload: Verify that driven pump impellers, conveyor rollers, or machine gearboxes turn freely without bearing drag.',
        ],
      },
      {
        heading: '2. Excessive Vibration & Unbalance Diagnostics',
        paragraphs: [
          'Excessive vibration damages couplings, driven equipment, and motor bearings. Use a vibration meter to classify vibration severity under ISO 10816 standards.',
          'If vibration occurs at 1x rotational RPM, suspect rotor unbalance or pulley eccentricity. If vibration is dominant at 2x RPM with high axial readings, the motor shaft is misaligned with the driven machine shaft. Perform precision laser shaft alignment to bring angular and offset misalignment within 0.05 mm.',
        ],
      },
      {
        heading: '3. Bearing Noise, Lubrication & Failure Modes',
        paragraphs: [
          'High-pitched screeching indicates grease starvation or hardened degraded lubricant. A low-pitched rumbling or grinding noise indicates bearing raceway spalling, fluting from shaft currents, or brinelling indentations from mechanical shock loads. Replace bearings immediately and pack with specified synthetic grease.',
        ],
      },
      {
        heading: '4. Electrical Tripping, Breaker Faults & Single Phasing',
        paragraphs: [
          'Single phasing occurs when one supply phase is lost due to a blown fuse, loose contactor terminal, or severed cable. An energized motor will draw up to 2.5 times rated full-load current on the remaining two phases, causing rapid stator winding burnout within 30 to 60 seconds.',
          'Install electronic motor protection relays with sensitive phase-loss and negative sequence current detection to isolate power instantly before thermal winding damage occurs.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'single-phase-electric-motor', 'ac-dc-brake-motors', 'cooling-tower-motor'],
    relatedBlogSlugs: [
      'complete-guide-to-industrial-electric-motors',
      'understanding-ac-induction-motors',
      'how-to-choose-the-right-electric-motor',
      'vibratory-motor-maintenance-guide',
      'how-to-select-motor-hp-rpm-voltage-mounting-type',
    ],
    faqIds: ['buy-04', 'buy-05', 'buy-03', 'prod-3ph-05', 'prod-1ph-04'],
  },

  // ==========================================
  // Category 4: Buying and Technical Guides
  // ==========================================
  {
    slug: 'factors-to-consider-before-buying-industrial-electric-motor-in-india',
    title: 'Important Factors to Consider Before Buying an Industrial Electric Motor in India',
    metaTitle: 'Factors to Consider Before Buying an Industrial Motor in India',
    metaDescription: 'Essential buyer’s guide for industrial electric motors in India. Learn key factors: IS standards, efficiency ratings, warranty, manufacturer verification & costs.',
    excerpt: 'An authoritative procurement guide for purchasing managers and plant engineers sourcing industrial electric motors from Indian manufacturers.',
    category: 'Buying & Technical Guides',
    publishedAt: '2026-11-04',
    readTime: '8 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-05--pavitra-social-media-10.webp',
    tableOfContents: [
      { id: 'the-indian-industrial-motor-market', title: 'Navigating the Indian Motor Manufacturing Market' },
      { id: 'compliance-with-indian-and-international-standards', title: '1. Standards Compliance (IS:325, IS:12615, IEC)' },
      { id: 'total-cost-of-ownership-vs-purchase-price', title: '2. Total Cost of Ownership (TCO) vs Purchase Price' },
      { id: 'manufacturer-credentials-and-infrastructure', title: '3. In-House Manufacturing & Quality Testing' },
      { id: 'availability-of-spare-parts-and-support', title: '4. Spares Availability & Factory Technical Support' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Navigating the Indian Motor Manufacturing Market',
        paragraphs: [
          'Selecting an industrial electric motor supplier in India requires looking beyond initial purchase price quotes. For high-volume continuous manufacturing facilities, motor reliability, energy efficiency, and immediate factory support determine whether a motor delivers decades of profitable operation or causes costly unplanned plant shutdowns.',
        ],
      },
      {
        heading: '1. Standards Compliance (IS:325, IS:12615, IEC)',
        paragraphs: [
          'Always verify that the manufacturer builds motors strictly to Indian Standards: IS:325 (three-phase induction motors specification), IS:12615 (energy efficiency levels for three-phase motors), IS:1231 (foot mounting dimensions), and IS:2223 (flange mounting dimensions). Compliant motors ensure guaranteed electrical performance and direct mechanical interchangeability.',
        ],
      },
      {
        heading: '2. Total Cost of Ownership (TCO) vs Purchase Price',
        paragraphs: [
          'The initial purchase price represents less than 3% to 5% of the total lifetime cost of an industrial electric motor; electrical power consumption accounts for over 92% of lifecycle costs, with maintenance making up the remainder.',
          'Investing in an IE2 or IE3 premium efficiency motor from Pavitra Industries typically pays back the marginal price premium within 6 to 14 months through monthly electricity bill savings.',
        ],
        specs: [
          ['Purchase Price Impact', '~3% to 5% of lifetime cost'],
          ['Maintenance & Repair', '~3% to 5% of lifetime cost'],
          ['Electrical Energy Consumption', '~90% to 94% of lifetime cost'],
          ['Typical Payback for IE2/IE3 Upgrade', '6 to 14 months based on Indian industrial power tariffs'],
        ],
      },
      {
        heading: '3. In-House Manufacturing & Quality Testing',
        paragraphs: [
          'Ensure your supplier maintains comprehensive in-house manufacturing infrastructure: automated stator core winding, dynamic rotor balancing on precision Schenck-type balancing machines, vacuum pressure impregnation facilities, and full electrical routine testing benches.',
          'Pavitra Industries operates advanced manufacturing works in Odhav GIDC, Ahmedabad, testing every motor for winding resistance, high-voltage withstand, no-load parameters, and vibration signatures before dispatch.',
        ],
      },
      {
        heading: '4. Spares Availability & Factory Technical Support',
        paragraphs: [
          'Verify that replacement terminal blocks, cooling fans, aluminum end bells, and specialized flange brackets are readily stocked for immediate dispatch to minimize unexpected maintenance downtime.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'custmize-motor', 'unbalance-vibratory-motor', 'ac-dc-brake-motors'],
    relatedBlogSlugs: [
      'how-to-choose-the-right-electric-motor',
      'how-to-select-motor-hp-rpm-voltage-mounting-type',
      'complete-guide-to-industrial-electric-motors',
      'understanding-ac-induction-motors',
      'common-electric-motor-problems-and-troubleshooting',
    ],
    faqIds: ['buy-01', 'buy-02', 'buy-07', 'buy-08', 'prod-3ph-03'],
  },

  {
    slug: 'how-to-select-motor-hp-rpm-voltage-mounting-type',
    title: 'How to Select the Right Motor HP, RPM, Voltage and Mounting Type (B3, B5, B14, B35)',
    metaTitle: 'How to Select Motor HP, RPM, Voltage & Mounting Type: B3, B5, B14',
    metaDescription: 'Step-by-step engineering tutorial on selecting motor HP, calculating full-load torque, choosing RPM, matching voltages & selecting B3, B5, B14, B35 mountings.',
    excerpt: 'A practical technical tutorial for engineers and machine builders: calculate HP from torque and speed, choose pole counts, and specify mechanical mountings.',
    category: 'Buying & Technical Guides',
    publishedAt: '2026-11-04',
    readTime: '9 min read',
    author: 'Pavitra Industries Engineering Team',
    image: '2025-05--Peach-Modern-New-Product-Skincare-Instagram-Post-6.webp',
    tableOfContents: [
      { id: 'engineering-selection-workflow', title: 'Motor Selection Engineering Workflow' },
      { id: 'step-1-calculating-horsepower-and-torque', title: '1. Calculating Motor Horsepower (HP) & Kilowatts (kW)' },
      { id: 'step-2-selecting-rated-speed-and-pole-count', title: '2. Selecting RPM & Pole Configurations' },
      { id: 'step-3-matching-voltage-and-frequency', title: '3. Electrical Supply: Voltage, Phase & Frequency' },
      { id: 'step-4-decoding-mounting-standards-b3-b5-b14-b35', title: '4. Decoding Mounting Standards: B3, B5, B14, B35' },
      { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' },
    ],
    blocks: [
      {
        heading: 'Motor Selection Engineering Workflow',
        paragraphs: [
          'Specifying the correct industrial motor requires four core mechanical and electrical decisions: calculating continuous and peak horsepower, determining rotational shaft speed, verifying available plant electrical supply, and matching physical mounting dimensions to the machinery chassis.',
        ],
      },
      {
        heading: '1. Calculating Motor Horsepower (HP) & Kilowatts (kW)',
        paragraphs: [
          'Mechanical power required depends on load torque and rotational speed:',
          'Power (kW) = (Torque in Nm · RPM) / 9550',
          'Power (HP) = Power (kW) / 0.7457',
          'Always factor in mechanical drive efficiency (e.g. 95% for direct couplings, 90% for V-belt pulleys, 80% to 92% for helical gearboxes). Add a safety service factor of 1.15 for standard industrial machinery to accommodate minor load spikes.',
        ],
      },
      {
        heading: '2. Selecting RPM & Pole Configurations',
        paragraphs: [
          'Pole count determines motor speed on a 50 Hz electrical power grid:',
          '• 2-Pole: 3000 RPM Synchronous | ~2880 RPM Full Load (high-speed pumps, centrifugal blowers)',
          '• 4-Pole: 1500 RPM Synchronous | ~1440 RPM Full Load (gearbox reducers, conveyors, machine tools)',
          '• 6-Pole: 1000 RPM Synchronous | ~960 RPM Full Load (heavy slurry pumps, mixers, fans)',
          '• 8-Pole: 750 RPM Synchronous | ~720 RPM Full Load (low-speed cooling tower fans, agitators)',
        ],
      },
      {
        heading: '3. Electrical Supply: Voltage, Phase & Frequency',
        paragraphs: [
          'Standard Indian industrial power is 415V ±10%, 3-Phase, 50 Hz. Single-phase equipment uses 230V ±10%, 50 Hz. For export machinery or special regional plants, Pavitra Industries manufactures motors wound for 220V, 380V, 460V, or 525V at 50 Hz or 60 Hz on request.',
        ],
      },
      {
        heading: '4. Decoding Mounting Standards: B3, B5, B14, B35',
        paragraphs: [
          'Mounting designations follow international standard IEC 60034-7 and Indian standard IS:1231/IS:2223:',
        ],
        items: [
          'B3 (Foot Mounted): The motor features cast mounting feet bolted onto a horizontal baseplate or channel foundation.',
          'B5 (Flange Mounted): The drive end features a large circular flange with unthreaded clearance holes that bolt onto a matching driven machine flange (flange diameter exceeds motor frame diameter).',
          'B14 (Face Mounted): The drive end features a compact circular face with internal tapped threaded holes, ideal for compact close-coupled pumps and miniature gearboxes.',
          'B35 (Foot cum Flange Mounted): The motor incorporates both base mounting feet and a B5 drive-end flange for heavy direct-coupled drives requiring dual anchoring.',
        ],
      },
    ],
    relatedProductSlugs: ['three-phase-induction-motor', 'custmize-motor', 'single-phase-electric-motor', 'ac-dc-brake-motors'],
    relatedBlogSlugs: [
      'how-to-choose-the-right-electric-motor',
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
      'complete-guide-to-industrial-electric-motors',
      'understanding-ac-induction-motors',
      'common-electric-motor-problems-and-troubleshooting',
    ],
    faqIds: ['buy-01', 'prod-3ph-02', 'prod-3ph-04', 'prod-1ph-05', 'buy-07'],
  },

  // ==========================================
  // Legacy Articles (Preserved for 100% Backward Compatibility)
  // ==========================================
  {
    slug: '🌟-what-is-a-vibratory-motor-complete-guide-working-types-applications',
    title: '🌟 What is a Vibratory Motor? Complete Guide – Working, Types & Applications',
    metaTitle: 'What is a Vibratory Motor? Complete Guide – Working, Types & Applications',
    metaDescription: 'A comprehensive technical guide to how vibratory motors work, unbalance weights, types, centrifugal forces, and industrial screening applications.',
    excerpt: 'A vibratory motor works on a simple principle: Eccentric weights are mounted on both ends of the motor shaft. When the shaft rotates, these weights create centrifugal force.',
    category: 'Vibratory Motor Knowledge',
    publishedAt: '2025-11-05',
    readTime: '6 min read',
    author: 'Pavitra Industries Editorial',
    image: '2025-11--1000040086-1024x1024.jpg',
    tableOfContents: [
      { id: 'how-does-a-vibratory-motor-work', title: 'How Does a Vibratory Motor Work?' },
      { id: 'types-of-vibratory-motors', title: 'Types of Vibratory Motors' },
      { id: 'applications-of-vibratory-motors', title: 'Applications of Vibratory Motors' },
      { id: 'why-choose-pavitra-industries', title: 'Why Choose Pavitra Industries?' },
    ],
    blocks: [
      {
        heading: 'How Does a Vibratory Motor Work?',
        paragraphs: [
          'A vibratory motor works on a simple principle: Eccentric weights are mounted on both ends of the motor shaft. When the shaft rotates, these weights create centrifugal force, causing the motor and the machine it is attached to to vibrate.',
          'Key Points: Adjustable Weights allow you to control the amplitude (strength of vibration). Higher RPM gives faster, smaller vibrations, while lower RPM gives stronger, slower vibrations.',
        ],
        items: [
          'Adjustable centrifugal force from 0% to 100%',
          'Heavy-duty bearings to withstand continuous radial loads',
          'Totally enclosed weatherproof body with IP55/IP65 ingress protection',
        ],
      },
      {
        heading: 'Types of Vibratory Motors',
        paragraphs: [
          'Different applications require different vibration patterns and mounting setups:',
        ],
        items: [
          'Foot Mounted Vibratory Motor: The most common type, fixed directly onto machines like vibrating feeders and screens.',
          'Flange Mounted Vibratory Motor: Designed for vertical vibration, commonly used in circular separators and sieves.',
          'Micro Vibratory Motor: Compact size, used for small hoppers, lab equipment, and automated packaging machines.',
        ],
      },
      {
        heading: 'Applications of Vibratory Motors',
        paragraphs: [
          'Vibratory motors are widely used across multiple manufacturing sectors:',
        ],
        items: [
          'Screening and Sieving: Separating materials by size in mining, food processing, and pharmaceuticals.',
          'Material Feeding: Regulating the flow of bulk materials into processing machines.',
          'Compaction: Removing air voids from concrete molds and bulk packaging.',
          'Hopper Flow Promotion: Preventing bulk material bridging and ratholing in storage silos.',
        ],
      },
      {
        heading: 'Why Choose Pavitra Industries?',
        paragraphs: [
          'At Pavitra Industries, we manufacture high-performance vibratory motors built for endurance. Our motors feature robust construction, high centrifugal force capacity, and energy-efficient operation compliant with global standards.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'top-flange-vibratory-motors', 'center-flange-vibratory-motor', 'micro-vibratory-motor'],
    relatedBlogSlugs: [
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-vibratory-motor',
      'unbalance-vibratory-motors-working-principle-applications',
      'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
      'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    ],
    faqIds: ['vib-01', 'vib-02', 'vib-04', 'vib-05', 'prod-unb-01'],
    isLegacy: true,
  },
  {
    slug: 'pavitra-industries-indias-leading-manufacturer-of-vibratory-motors-and-equipment',
    title: 'Pavitra Industries, India’s Leading Manufacturer of Vibratory Motors and Equipment',
    metaTitle: 'Pavitra Industries: Premier Vibratory & Electric Motor Manufacturer',
    metaDescription: 'Pavitra Industries’ history, mission, global reach, and wide electric & vibratory motor product range exported worldwide from Ahmedabad, India.',
    excerpt: 'In today’s rapidly evolving industrial world, efficiency, reliability, and technological innovation are the backbones of progress. Pavitra Industries has been a symbol of these values.',
    category: 'Buying & Technical Guides',
    publishedAt: '2025-05-15',
    readTime: '6 min read',
    author: 'Pavitra Industries Editorial',
    image: '2025-05--pavitra-social-media-8.webp',
    tableOfContents: [
      { id: 'introduction-to-pavitra', title: 'Introduction' },
      { id: 'our-mission-and-vision', title: 'Our Mission and Vision' },
      { id: 'our-product-range', title: 'Comprehensive Product Range' },
      { id: 'commitment-to-quality', title: 'Commitment to Quality & Global Reach' },
    ],
    blocks: [
      {
        heading: 'Introduction',
        paragraphs: [
          'In today’s rapidly evolving industrial world, efficiency, reliability, and technological innovation are the backbones of progress. For over 15 years, Pavitra Industries has been a symbol of these values, emerging as one of India’s most trusted manufacturers of vibratory motors and equipment.',
        ],
      },
      {
        heading: 'Our Mission and Vision',
        paragraphs: [
          'Our mission is simple: to empower industries with cutting-edge vibration technology that enhances efficiency, reduces downtime, and drives growth. We envision becoming the global benchmark for vibratory equipment, known for uncompromising quality and customer-centric engineering.',
        ],
      },
      {
        heading: 'Comprehensive Product Range',
        paragraphs: [
          'We cater to diverse industries with an extensive portfolio:',
        ],
        items: [
          'Unbalance Vibratory Motors: Heavy-duty design for industrial screens, hoppers, and conveyors.',
          'Three Phase Induction Motors: Reliable, high-efficiency motors from 0.25 HP to 75 HP.',
          'Brake Motors: Precision fail-safe stopping for cranes, hoists, and material handling.',
          'Flange-Mounted Vibratory Motors: Top flange, center flange, and double flange motors for specialized sieves.',
          'Custom Industrial Motors: Tailored shaft dimensions, custom voltages, and specialized mountings.',
        ],
      },
      {
        heading: 'Commitment to Quality & Global Reach',
        paragraphs: [
          'From state-of-the-art manufacturing facilities in Ahmedabad, Gujarat, every motor undergoes rigorous testing for vibration limits, thermal insulation, and mechanical longevity before export across domestic and international markets.',
        ],
      },
    ],
    relatedProductSlugs: ['unbalance-vibratory-motor', 'three-phase-induction-motor', 'custmize-motor', 'cooling-tower-motor'],
    relatedBlogSlugs: [
      'factors-to-consider-before-buying-industrial-electric-motor-in-india',
      'complete-guide-to-industrial-electric-motors',
      'what-is-a-vibratory-motor-working-principle-types-applications',
      'how-to-choose-the-right-electric-motor',
      'vibratory-motor-maintenance-guide',
    ],
    faqIds: ['buy-02', 'buy-07', 'gen-02', 'prod-3ph-01', 'vib-05'],
    isLegacy: true,
  },
];

// Product to 5 Related Blogs Mapping (All 14 Products)
export const productToBlogSlugsMap: Record<string, string[]> = {
  'three-phase-induction-motor': [
    'complete-guide-to-industrial-electric-motors',
    'understanding-ac-induction-motors',
    'how-to-choose-the-right-electric-motor',
    'common-electric-motor-problems-and-troubleshooting',
    'how-to-select-motor-hp-rpm-voltage-mounting-type',
  ],
  'single-phase-electric-motor': [
    'single-phase-vs-three-phase-electric-motors',
    'complete-guide-to-industrial-electric-motors',
    'how-to-choose-the-right-electric-motor',
    'common-electric-motor-problems-and-troubleshooting',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
  ],
  'ac-dc-brake-motors': [
    'complete-guide-to-industrial-electric-motors',
    'how-to-choose-the-right-electric-motor',
    'understanding-ac-induction-motors',
    'common-electric-motor-problems-and-troubleshooting',
    'how-to-select-motor-hp-rpm-voltage-mounting-type',
  ],
  'unbalance-vibratory-motor': [
    'what-is-a-vibratory-motor-working-principle-types-applications',
    'how-to-choose-the-right-vibratory-motor',
    'unbalance-vibratory-motors-working-principle-applications',
    'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    'vibratory-motor-maintenance-guide',
  ],
  'bench-polisher-machine': [
    'complete-guide-to-industrial-electric-motors',
    'how-to-choose-the-right-electric-motor',
    'single-phase-vs-three-phase-electric-motors',
    'common-electric-motor-problems-and-troubleshooting',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
  ],
  'bench-grinder-machine': [
    'complete-guide-to-industrial-electric-motors',
    'how-to-choose-the-right-electric-motor',
    'single-phase-vs-three-phase-electric-motors',
    'common-electric-motor-problems-and-troubleshooting',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
  ],
  'needle-vibrator-motors': [
    'what-is-a-vibratory-motor-working-principle-types-applications',
    'applications-of-vibratory-motors-in-construction-mining-food-processing',
    'how-to-choose-the-right-vibratory-motor',
    'vibratory-motor-maintenance-guide',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
  ],
  'cooling-tower-motor': [
    'how-to-select-the-right-motor-for-cooling-tower-applications',
    'understanding-ac-induction-motors',
    'complete-guide-to-industrial-electric-motors',
    'common-electric-motor-problems-and-troubleshooting',
    'how-to-select-motor-hp-rpm-voltage-mounting-type',
  ],
  'sepration-vibrator-motor': [
    'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
    'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    'unbalance-vibratory-motors-working-principle-applications',
    'applications-of-vibratory-motors-in-construction-mining-food-processing',
    'vibratory-motor-maintenance-guide',
  ],
  'custmize-motor': [
    'how-to-choose-the-right-electric-motor',
    'how-to-select-motor-hp-rpm-voltage-mounting-type',
    'complete-guide-to-industrial-electric-motors',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
    'understanding-ac-induction-motors',
  ],
  'top-flange-vibratory-motors': [
    'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
    'what-is-a-vibratory-motor-working-principle-types-applications',
    'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    'unbalance-vibratory-motors-working-principle-applications',
    'vibratory-motor-maintenance-guide',
  ],
  'double-flange-vibratory-motor': [
    'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
    'how-to-choose-the-right-vibratory-motor',
    'unbalance-vibratory-motors-working-principle-applications',
    'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    'vibratory-motor-maintenance-guide',
  ],
  'center-flange-vibratory-motor': [
    'top-flange-vs-center-flange-vs-double-flange-vibratory-motors',
    'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors',
    'applications-of-vibratory-motors-in-construction-mining-food-processing',
    'what-is-a-vibratory-motor-working-principle-types-applications',
    'vibratory-motor-maintenance-guide',
  ],
  'micro-vibratory-motor': [
    'what-is-a-vibratory-motor-working-principle-types-applications',
    'how-to-choose-the-right-vibratory-motor',
    'unbalance-vibratory-motors-working-principle-applications',
    'applications-of-vibratory-motors-in-construction-mining-food-processing',
    'factors-to-consider-before-buying-industrial-electric-motor-in-india',
  ],
};

// Aliases
productToBlogSlugsMap['separation-vibrator-motor'] = productToBlogSlugsMap['sepration-vibrator-motor'];
productToBlogSlugsMap['customized-motor'] = productToBlogSlugsMap['custmize-motor'];

// Fast Lookup Maps & Caches
const blogBySlugMap = new Map<string, BlogPost>(
  allBlogPosts.map((b) => [b.slug, b])
);

const blogsByCategoryMap = new Map<BlogCategory, BlogPost[]>();
blogCategories.forEach((cat) => {
  blogsByCategoryMap.set(
    cat,
    allBlogPosts.filter((b) => b.category === cat)
  );
});

const blogsForProductCache = new Map<string, BlogPost[]>();

type CachedBlogPost = {
  post: BlogPost;
  searchText: string;
};

const blogSearchCache: CachedBlogPost[] = allBlogPosts.map((post) => ({
  post,
  searchText: `${post.title} ${post.excerpt} ${post.category}`.toLowerCase(),
}));

// Helper Functions
export function findBlogPost(slug: string): BlogPost | undefined {
  // Normalize potential trailing slash or encoding
  const cleanSlug = slug.replace(/^\/|\/$/g, '');
  return blogBySlugMap.get(cleanSlug);
}

export function getBlogsByCategory(category: BlogCategory): BlogPost[] {
  return blogsByCategoryMap.get(category) || [];
}

export function getBlogsForProduct(productSlug: string): BlogPost[] {
  const cached = blogsForProductCache.get(productSlug);
  if (cached) return cached;

  const blogSlugs = productToBlogSlugsMap[productSlug] || [];
  const blogs = blogSlugs
    .map((slug) => blogBySlugMap.get(slug))
    .filter((b): b is BlogPost => b !== undefined)
    .slice(0, 5);

  blogsForProductCache.set(productSlug, blogs);
  return blogs;
}

export function getRelatedBlogsForPost(post: BlogPost): BlogPost[] {
  if (post.relatedBlogSlugs && post.relatedBlogSlugs.length > 0) {
    const list = post.relatedBlogSlugs
      .map((slug) => blogBySlugMap.get(slug))
      .filter((b): b is BlogPost => b !== undefined && b.slug !== post.slug);
    if (list.length >= 5) return list.slice(0, 5);
  }
  // Fallback: match by category or other posts
  return allBlogPosts.filter((b) => b.slug !== post.slug).slice(0, 5);
}

export function searchBlogPosts(query: string, category?: string): BlogPost[] {
  const q = query.trim().toLowerCase();
  const hasCategory = Boolean(category && category !== 'All');

  if (!q && !hasCategory) return allBlogPosts;

  return blogSearchCache
    .filter(({ post, searchText }) => {
      if (hasCategory && post.category !== category) return false;
      if (!q) return true;
      return searchText.includes(q);
    })
    .map(({ post }) => post);
}
