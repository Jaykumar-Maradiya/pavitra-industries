export type FAQCategory =
  | 'General Electric Motors'
  | 'Vibratory Motors'
  | 'Product-Specific'
  | 'Buying & Maintenance';

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
  productSlugs?: string[];
  blogSlugs?: string[];
};

export const allFaqs: FAQItem[] = [
  // ==========================================
  // Category A: General Electric Motor FAQs
  // ==========================================
  {
    id: 'gen-01',
    question: 'What is an industrial electric motor and how does it function?',
    answer:
      'An industrial electric motor is a heavy-duty electromechanical device that converts electrical energy into rotational mechanical power via electromagnetic induction. In AC induction motors, alternating current supplied to stator windings creates a rotating magnetic field (RMF), inducing rotor currents and magnetic torque that turns the drive shaft to power industrial machinery such as pumps, conveyors, fans, and compressors.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'single-phase-electric-motor'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'understanding-ac-induction-motors'],
  },
  {
    id: 'gen-02',
    question: 'What are the main types of industrial electric motors available in India?',
    answer:
      'The primary types of industrial electric motors include Three-Phase AC Squirrel Cage Induction Motors, Single-Phase AC Motors, AC/DC Electromagnetic Brake Motors, Vibratory / Vibro Motors, Cooling Tower Motors, and Special Purpose / Flameproof Motors. Pavitra Industries manufactures motors ranging from 0.25 HP to 75 HP across standard Indian and IEC frame sizes (63 to 225M/L).',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'custmize-motor'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'gen-03',
    question: 'What is the difference between AC induction motors and DC motors?',
    answer:
      'AC induction motors operate on alternating current using brushless electromagnetic stator-rotor induction, offering robust reliability, minimal maintenance, and high efficiency in rugged manufacturing environments. DC motors require direct current and typically use mechanical brushes and commutators, which require regular servicing, though they provide straightforward speed control without needing a variable frequency drive.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'ac-dc-brake-motors'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'understanding-ac-induction-motors'],
  },
  {
    id: 'gen-04',
    question: 'How do single-phase and three-phase electric motors compare in industrial performance?',
    answer:
      'Three-phase electric motors deliver constant rotating magnetic fields, higher power efficiency (IE2/IE3 standards), higher starting torque, and balanced electrical loads, making them the standard for industrial machinery above 3 HP. Single-phase motors operate on 230V residential or light commercial power and require starting capacitors or centrifugal switches to initiate rotation, generally limited up to 5 HP.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'single-phase-electric-motor'],
    blogSlugs: ['single-phase-vs-three-phase-electric-motors', 'complete-guide-to-industrial-electric-motors'],
  },
  {
    id: 'gen-05',
    question: 'What factors determine the energy efficiency of an electric motor?',
    answer:
      'Motor efficiency is determined by minimizing electrical stator resistance losses, rotor copper losses, core magnetic hysteresis losses, friction and windage from cooling fans, and stray load losses. High-grade CRNGO (Cold Rolled Non-Grain Oriented) silicon electrical steel laminations, precision copper winding density, and precision dynamically balanced rotors allow motors to achieve IE2 and IE3 high efficiency ratings under IS:12615.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['understanding-ac-induction-motors', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'gen-06',
    question: 'What is the significance of motor insulation class (Class F vs Class H)?',
    answer:
      'Insulation class designates the maximum temperature winding materials can withstand without breakdown. Class F insulation is rated for maximum 155°C operation (with a 105°C rise limit), providing strong thermal safety margins for industrial continuous duty (S1). Class H insulation withstands up to 180°C, recommended for harsh high-temperature surroundings, frequent starts/stops, or severe vibratory environments.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'cooling-tower-motor', 'ac-dc-brake-motors'],
    blogSlugs: ['how-to-choose-the-right-electric-motor', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'gen-07',
    question: 'What do IP55 and IP65 enclosure ratings mean for industrial motors?',
    answer:
      'IP (Ingress Protection) ratings define sealing against dust and moisture under IEC 60529. IP55 means complete protection against harmful dust ingress and resistance to low-pressure water jets from any direction. IP65 indicates total dust-tight sealing and protection against water spray, making it critical for washdown food processing plants, chemical facilities, and outdoor vibrating screen applications.',
    category: 'General Electric Motors',
    productSlugs: ['cooling-tower-motor', 'unbalance-vibratory-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'gen-08',
    question: 'Can Pavitra Industries electric motors be used with Variable Frequency Drives (VFDs)?',
    answer:
      'Yes, Pavitra Industries manufactures three-phase induction motors with Class F or Class H dual-coated enameled copper winding wire and phase separators that withstand high-voltage PWM switching spikes from VFDs. For prolonged low-speed operation, forced-cooling auxiliary blowers can be integrated to ensure optimal heat dissipation across wide speed ranges.',
    category: 'General Electric Motors',
    productSlugs: ['three-phase-induction-motor', 'custmize-motor'],
    blogSlugs: ['understanding-ac-induction-motors', 'how-to-choose-the-right-electric-motor'],
  },

  // ==========================================
  // Category B: Vibratory Motor FAQs
  // ==========================================
  {
    id: 'vib-01',
    question: 'What is an industrial vibratory motor and how does it generate vibration?',
    answer:
      'An industrial vibratory motor (or unbalance motor) is an electromechanical drive that produces continuous oscillating mechanical force. It features adjustable semi-circular eccentric weights fastened to both ends of an extended high-tensile rotor shaft. As the shaft spins at rated RPM (750 to 3000 RPM), centrifugal force F = m · r · ω² creates controlled sinusoidal or circular vibrations transferred directly to the mounting structure.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'top-flange-vibratory-motors'],
    blogSlugs: ['what-is-a-vibratory-motor-working-principle-types-applications', 'unbalance-vibratory-motors-working-principle-applications'],
  },
  {
    id: 'vib-02',
    question: 'How do adjustable eccentric weights control vibration amplitude and force?',
    answer:
      'Each end of the motor shaft carries a fixed weight and an angularly adjustable weight. By loosening the clamping bolts and rotating the movable weight relative to the fixed weight using graduated percentage indicators (from 0% to 100%), operators adjust the net center-of-mass eccentricity. This alters the output centrifugal force and physical stroke amplitude to match material flow characteristics.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'center-flange-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'vibratory-motor-maintenance-guide'],
  },
  {
    id: 'vib-03',
    question: 'What is the difference between circular vibration and linear vibration?',
    answer:
      'Circular vibration is generated by a single centrally mounted vibratory motor, producing 360-degree rotational force ideal for round gyro separators, hoppers, and foundry shakeouts. Linear vibration is produced by mounting two identical vibratory motors side by side rotating synchronously in opposite directions; lateral forces cancel out, producing unidirectional straight-line throw ideal for horizontal vibrating conveyors, screens, and dewatering tables.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'double-flange-vibratory-motor'],
    blogSlugs: ['how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'vib-04',
    question: 'How do I select the right RPM (Pole count) for a vibratory motor?',
    answer:
      'Motor RPM dictates vibration frequency and stroke amplitude. 2-Pole (3000 RPM) motors produce high frequency and low amplitude, ideal for fine powder sieving and chute flow facilitation. 4-Pole (1500 RPM) motors provide medium frequency and amplitude for medium screening and feeding. 6-Pole (1000 RPM) and 8-Pole (750 RPM) motors generate high stroke amplitude and lower frequency, essential for heavy aggregate screening and conveying.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'sepration-vibrator-motor'],
    blogSlugs: ['how-to-choose-the-right-vibratory-motor', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },
  {
    id: 'vib-05',
    question: 'What is centrifugal force in vibratory motors and what range does Pavitra Industries offer?',
    answer:
      'Centrifugal force is the dynamic outward radial force generated by the spinning eccentric masses, expressed in kilograms (kgf) or kilonewtons (kN). Pavitra Industries manufactures vibratory motors delivering centrifugal force ranges from ultra-compact 10 kgf (in micro series) up to 12,000 kgf in heavy-duty foot-mounted and flange-mounted models for heavy quarry screening and industrial material handling.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'micro-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'vib-06',
    question: 'Why are special heavy-duty bearings required in vibratory motors?',
    answer:
      'Unlike conventional motors where radial shaft loads are relatively steady, vibratory motor bearings endure continuous cyclic radial forces up to tens of kilonewtons at thousands of cycles per minute. Pavitra Industries utilizes heavy-duty NJ-series cylindrical roller bearings or spherical roller bearings with high dynamic load ratings, C3/C4 internal radial clearance, and special synthetic high-temperature vibration-proof grease.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor', 'double-flange-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'vib-07',
    question: 'How do top flange, center flange, and double flange vibratory motors differ?',
    answer:
      'Top flange motors feature a mounting flange at the upper casing for direct bolting under vertical screening decks. Center flange motors have their mounting flange machined directly around the center of gravity, ideal for multi-deck circular gyro screens and pharmaceutical vibro sieves. Double flange motors feature robust dual flanges on both housing ends, providing maximum mechanical stability for heavy-duty quarry dewatering screens.',
    category: 'Vibratory Motors',
    productSlugs: ['top-flange-vibratory-motors', 'center-flange-vibratory-motor', 'double-flange-vibratory-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'vib-08',
    question: 'What causes a vibratory motor to overheat during operation?',
    answer:
      'Vibratory motor overheating is commonly caused by loose mounting bolts (which create severe uncontrolled resonant vibration spikes), asymmetrical weight settings between drive and non-drive ends, bearing over-greasing or under-greasing, operating outside rated voltage/frequency tolerances, or poor ventilation due to heavy material buildup on motor cooling fins.',
    category: 'Vibratory Motors',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'common-electric-motor-problems-and-troubleshooting'],
  },

  // ==========================================
  // Category C: Product-Specific FAQs (14 Products x 5 FAQs = 70 FAQs)
  // ==========================================

  // 1. Three Phase AC Induction Motor
  {
    id: 'prod-3ph-01',
    question: 'What is the power range and standard voltage for Pavitra Industries Three Phase Motors?',
    answer:
      'Pavitra Industries manufactures Three Phase AC Induction Motors ranging from 0.25 HP to 75 HP (0.18 kW to 55 kW). Standard operating voltage is 415V ±10% at 50 Hz, 3 Phase. Custom voltages such as 220V, 380V, 460V, and 525V (50/60 Hz) can be manufactured upon customer request for export and specialized plant requirements.',
    category: 'Product-Specific',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'prod-3ph-02',
    question: 'Which mounting configurations are available for Three Phase Induction Motors?',
    answer:
      'Our Three Phase Induction Motors are available in B3 (Foot Mounted), B5 (Flange Mounted with clear holes), B14 (Face Mounted with tapped holes), and B35 (Foot cum Flange Mounted) arrangements. All mounting dimensions adhere to Indian Standards IS:1231, IS:2223, and IEC 60072 frame guidelines from 63 to 225M/L.',
    category: 'Product-Specific',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['how-to-select-motor-hp-rpm-voltage-mounting-type', 'complete-guide-to-industrial-electric-motors'],
  },
  {
    id: 'prod-3ph-03',
    question: 'What efficiency classes do Pavitra Three Phase Induction Motors meet?',
    answer:
      'We manufacture three-phase squirrel cage motors compliant with Indian standard IS:12615 and international standard IEC 60034-30-1, offering standard efficiency and optional high efficiency IE2 and premium efficiency IE3 ratings. IE2/IE3 motors feature low-loss magnetic silicon laminations and optimized copper rotor conductors to reduce industrial energy consumption.',
    category: 'Product-Specific',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['understanding-ac-induction-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-3ph-04',
    question: 'What is the difference between synchronous speed and rated RPM in three-phase motors?',
    answer:
      'Synchronous speed is the theoretical rotational speed of the stator’s magnetic field (calculated as Ns = 120 · f / P, yielding 3000, 1500, 1000, or 750 RPM at 50 Hz). Induction motors require rotor slip to induce torque, resulting in actual full-load rated shaft speeds slightly lower (e.g., ~2880 RPM for 2-pole and ~1440 RPM for 4-pole).',
    category: 'Product-Specific',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['understanding-ac-induction-motors', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'prod-3ph-05',
    question: 'What routine maintenance is required for three-phase squirrel cage motors?',
    answer:
      'Routine maintenance involves regular verification of terminal connection tightness, measuring winding insulation resistance with a 500V megohmmeter (minimum 1.0 MΩ required), checking bearing lubrication intervals using specified lithium grease, cleaning air inlet cowls, and monitoring vibration signatures and full-load operating current draw.',
    category: 'Product-Specific',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'complete-guide-to-industrial-electric-motors'],
  },

  // 2. Single Phase Electric Motor
  {
    id: 'prod-1ph-01',
    question: 'What power ratings and configurations do Pavitra Single Phase Electric Motors cover?',
    answer:
      'Pavitra Industries manufactures Single Phase Electric Motors from 0.25 HP to 5 HP (0.18 kW to 3.7 kW) operating on 230V ±10%, single phase, 50 Hz. We supply capacitor-start induction-run (CSIR) and capacitor-start capacitor-run (CSCR) configurations designed for high starting torque and energy-efficient continuous duty (S1).',
    category: 'Product-Specific',
    productSlugs: ['single-phase-electric-motor'],
    blogSlugs: ['single-phase-vs-three-phase-electric-motors', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'prod-1ph-02',
    question: 'Why are starting and running capacitors used in single-phase motors?',
    answer:
      'Single-phase AC creates an oscillating rather than rotating magnetic field, meaning a standstill rotor has zero net starting torque. A start capacitor creates a 90-degree phase shift in an auxiliary winding to generate rotational torque. In CSCR motors, a run capacitor remains in the circuit to improve operating efficiency, power factor, and acoustic smoothness.',
    category: 'Product-Specific',
    productSlugs: ['single-phase-electric-motor'],
    blogSlugs: ['single-phase-vs-three-phase-electric-motors', 'common-electric-motor-problems-and-troubleshooting'],
  },
  {
    id: 'prod-1ph-03',
    question: 'Which applications are best suited for single-phase electric motors?',
    answer:
      'Single-phase motors are ideal where three-phase power is unavailable or cost-prohibitive. Common applications include commercial air compressors, domestic and agricultural water pumps, small machine tools, workshop drill presses, exhaust blowers, commercial dough mixers, and printing machinery up to 5 HP.',
    category: 'Product-Specific',
    productSlugs: ['single-phase-electric-motor'],
    blogSlugs: ['single-phase-vs-three-phase-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-1ph-04',
    question: 'What are the most frequent causes of single-phase motor failure?',
    answer:
      'Frequent single-phase motor issues include degraded or shorted start/run electrolytic capacitors, sticking centrifugal switches that fail to disconnect the starting winding, severe low supply voltage (causing high stator current), and thermal overload resulting from continuous mechanical jamming in the driven pump or compressor.',
    category: 'Product-Specific',
    productSlugs: ['single-phase-electric-motor'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'single-phase-vs-three-phase-electric-motors'],
  },
  {
    id: 'prod-1ph-05',
    question: 'Can Pavitra single-phase motors be mounted in flange orientations?',
    answer:
      'Yes, our single-phase motors are manufactured in standard frame sizes from 63 to 132 as per IEC:34/7 and are readily available in B3 (Foot), B5 (Flange), B14 (Face), and B35 (Foot cum Flange) configurations to fit direct-coupled gearboxes and pump housings.',
    category: 'Product-Specific',
    productSlugs: ['single-phase-electric-motor'],
    blogSlugs: ['how-to-select-motor-hp-rpm-voltage-mounting-type', 'single-phase-vs-three-phase-electric-motors'],
  },

  // 3. AC/DC Brake Motors
  {
    id: 'prod-brk-01',
    question: 'How does the electromagnetic brake mechanism work in Pavitra Brake Motors?',
    answer:
      'Our brake motors utilize a fail-safe, spring-loaded electromagnetic brake mechanism mounted on the non-drive end. When electrical power is energized, an electromagnetic coil compresses the heavy-duty brake springs, releasing the friction disc so the rotor spins freely. When power is removed or interrupted, the springs immediately force the friction disc against the brake plate, stopping rotation within milliseconds.',
    category: 'Product-Specific',
    productSlugs: ['ac-dc-brake-motors'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'prod-brk-02',
    question: 'What is the difference between AC brake coils and DC brake coils?',
    answer:
      'AC brakes operate directly on the AC supply and engage extremely fast, making them ideal for frequent cycling where instantaneous stopping is required. DC brakes utilize an internal or external rectifier unit to convert AC to DC power; they provide softer, controlled stopping, lower acoustic noise, and extended friction disc service life under heavy inertial loads.',
    category: 'Product-Specific',
    productSlugs: ['ac-dc-brake-motors'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-brk-03',
    question: 'What power capacities and duty cycles do Pavitra Brake Motors support?',
    answer:
      'Pavitra Industries manufactures AC/DC Brake Motors from 0.25 HP to 30 HP (0.18 kW to 22 kW) in standard speeds of 750, 1000, 1500, and 3000 RPM. They are designed for S1 (continuous duty) and S4 (intermittent duty with rapid starting and mechanical braking cycles).',
    category: 'Product-Specific',
    productSlugs: ['ac-dc-brake-motors'],
    blogSlugs: ['how-to-select-motor-hp-rpm-voltage-mounting-type', 'complete-guide-to-industrial-electric-motors'],
  },
  {
    id: 'prod-brk-04',
    question: 'Is a manual brake release lever available on Pavitra Brake Motors?',
    answer:
      'Yes, an optional manual release hand lever can be supplied on the brake housing. This allows plant maintenance engineers to manually disengage the brake during power outages, commissioning, or mechanical alignment without energizing electrical coils.',
    category: 'Product-Specific',
    productSlugs: ['ac-dc-brake-motors'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'common-electric-motor-problems-and-troubleshooting'],
  },
  {
    id: 'prod-brk-05',
    question: 'Where are AC/DC Brake Motors primarily utilized in Indian industries?',
    answer:
      'Brake motors are critical in applications where unpowered drifting causes severe safety hazards or process errors. Key applications include overhead cranes, hoists, goods elevators, inclined conveyor belts, automated packaging indexers, textile looms, and precision machine tool spindle stops.',
    category: 'Product-Specific',
    productSlugs: ['ac-dc-brake-motors'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'complete-guide-to-industrial-electric-motors'],
  },

  // 4. Unbalance Vibratory Motor
  {
    id: 'prod-unb-01',
    question: 'What makes Pavitra Unbalance Vibratory Motors heavy-duty and reliable?',
    answer:
      'Our unbalance vibratory motors feature ductile cast iron or heavy-gauge steel bodies, oversized alloy shafts, Class F or H vacuum-impregnated windings, IP55/IP65 weatherproof sealing, and premium NJ cylindrical roller bearings engineered to withstand centrifugal forces up to 12,000 kgf under continuous 24/7 duty.',
    category: 'Product-Specific',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'prod-unb-02',
    question: 'How do you adjust the centrifugal force on Pavitra unbalance motors?',
    answer:
      'After isolating electrical power and removing end caps, loosen the clamping nut on the movable eccentric weight block. Rotate the outer weight to align the pointer with the desired percentage mark (0% to 100%) on the graduated dial. Ensure both drive and non-drive ends are aligned to identical percentage settings before securing clamping bolts.',
    category: 'Product-Specific',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'vibratory-motor-maintenance-guide'],
  },
  {
    id: 'prod-unb-03',
    question: 'What speeds and pole options are available for unbalance vibratory motors?',
    answer:
      'We supply unbalance vibratory motors in 2-Pole (3000 RPM, high frequency/low stroke), 4-Pole (1500 RPM, general screening and feeding), 6-Pole (1000 RPM, coarse classification), and 8-Pole (750 RPM, large amplitude conveying and hopper unloading) configurations.',
    category: 'Product-Specific',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['how-to-choose-the-right-vibratory-motor', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },
  {
    id: 'prod-unb-04',
    question: 'What type of mounting fasteners should be used with unbalance vibratory motors?',
    answer:
      'Always utilize high-tensile Grade 8.8 or Grade 10.9 mounting bolts with hardened flat washers and prevailing torque lock nuts or Nord-Lock wedge-locking washers. Standard mild steel bolts will stretch and fail under continuous dynamic cyclical shear stresses.',
    category: 'Product-Specific',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'unbalance-vibratory-motors-working-principle-applications'],
  },
  {
    id: 'prod-unb-05',
    question: 'What are the main applications of unbalance vibratory motors?',
    answer:
      'Key applications include vibrating screens, circular sieves, bin dischargers, hopper anti-bridging vibrators, compaction tables, foundry shakeout units, vibrating feeders, and bulk solid conveyors across the mining, cement, agrochemical, and pharmaceutical industries.',
    category: 'Product-Specific',
    productSlugs: ['unbalance-vibratory-motor'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },

  // 5. Bench Polisher Machine
  {
    id: 'prod-pol-01',
    question: 'What power range and wheel capacities does the Pavitra Bench Polisher offer?',
    answer:
      'Pavitra Industries manufactures industrial Bench Polisher Machines from 0.25 HP to 10 HP (0.18 kW to 7.5 kW) in single-phase (230V) and three-phase (415V) configurations. Dual extended spindles accommodate polishing mops and buffing wheels from 100mm to 350mm diameter.',
    category: 'Product-Specific',
    productSlugs: ['bench-polisher-machine'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-pol-02',
    question: 'Why is dual spindle design important on bench polishers?',
    answer:
      'A dual spindle shaft allows operators to mount different buffing stages simultaneously (e.g., cutting compound on one wheel and fine polishing compound on the opposing wheel), streamlining metal and jewelry finishing without pausing to swap wheels.',
    category: 'Product-Specific',
    productSlugs: ['bench-polisher-machine'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'prod-pol-03',
    question: 'What speeds are bench polishers typically operated at?',
    answer:
      'Standard operating speeds are 1440 RPM (4-pole) or 2880 RPM (2-pole). High-speed 2880 RPM models are preferred for jewelry and brassware where high peripheral surface speed creates mirror luster finishes.',
    category: 'Product-Specific',
    productSlugs: ['bench-polisher-machine'],
    blogSlugs: ['how-to-select-motor-hp-rpm-voltage-mounting-type', 'complete-guide-to-industrial-electric-motors'],
  },
  {
    id: 'prod-pol-04',
    question: 'What construction materials ensure low vibration on Pavitra bench polishers?',
    answer:
      'Our bench polishers feature heavy-duty fine-grain cast iron body castings with wide mounting bases and dynamically balanced rotors on deep groove ball bearings, preventing machine wandering and ensuring vibration-free hand finishing.',
    category: 'Product-Specific',
    productSlugs: ['bench-polisher-machine'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-pol-05',
    question: 'Which industries rely on Pavitra Bench Polisher Machines?',
    answer:
      'They are widely used in jewelry manufacturing, watchmaking, brass and aluminum hardware finishing, automotive chrome restoration, cutlery production, and precision tool sharpening workshops across Ahmedabad and India.',
    category: 'Product-Specific',
    productSlugs: ['bench-polisher-machine'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'applications-of-vibratory-motors-in-construction-mining-food-processing'],
  },

  // 6. Bench Grinder Machine
  {
    id: 'prod-grn-01',
    question: 'What power ratings and grinding wheel sizes are available for Pavitra Bench Grinders?',
    answer:
      'Our Bench Grinders range from 0.12 HP to 5 HP (single-phase and three-phase), accommodating grinding wheels from 100mm (4") up to 355mm (14"). Pedestal floor stands and adjustable eye shields are available for all models.',
    category: 'Product-Specific',
    productSlugs: ['bench-grinder-machine'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-grn-02',
    question: 'Does the Pavitra Bench Grinder comply with Indian Safety Standards?',
    answer:
      'Yes, all grinders are designed in accordance with Indian standard IS-325 and safety guidelines, equipped with heavy-gauge steel wheel guards, cast tool rests with spark deflectors, and shatterproof eye shields.',
    category: 'Product-Specific',
    productSlugs: ['bench-grinder-machine'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'complete-guide-to-industrial-electric-motors'],
  },
  {
    id: 'prod-grn-03',
    question: 'What is the duty cycle rating of Pavitra workshop bench grinders?',
    answer:
      'Our workshop grinders are rated for continuous S1 duty with Class F insulation and totally enclosed motor frames, preventing metallic grinding dust from entering windings and causing premature stator burnouts.',
    category: 'Product-Specific',
    productSlugs: ['bench-grinder-machine'],
    blogSlugs: ['understanding-ac-induction-motors', 'common-electric-motor-problems-and-troubleshooting'],
  },
  {
    id: 'prod-grn-04',
    question: 'How do I choose between a bench grinder and a pedestal grinder?',
    answer:
      'Bench grinders are bolted to existing sturdy workbenches for compact space, while pedestal grinders include a heavy cast-iron column for standalone workshop placement, accommodating larger workpieces and heavy deburring.',
    category: 'Product-Specific',
    productSlugs: ['bench-grinder-machine'],
    blogSlugs: ['how-to-choose-the-right-electric-motor', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-grn-05',
    question: 'What maintenance is recommended for industrial bench grinders?',
    answer:
      'Regularly true and dress grinding wheels with a diamond wheel dresser, ensure tool rests remain within 3mm of the abrasive wheel face, clean dust accumulation from wheel guards, and inspect bearings for smooth rotation.',
    category: 'Product-Specific',
    productSlugs: ['bench-grinder-machine'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },

  // 7. Needle Vibrator Motors
  {
    id: 'prod-ndl-01',
    question: 'What is the function of a needle vibrator motor in concrete construction?',
    answer:
      'A needle vibrator motor drives a flexible shaft and vibrating poker needle at high frequency into freshly placed concrete. Vibration liquefies the mix, eliminating trapped air voids and ensuring dense consolidation around dense rebar reinforcement for maximum compressive strength.',
    category: 'Product-Specific',
    productSlugs: ['needle-vibrator-motors'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'prod-ndl-02',
    question: 'What power capacities are available for Pavitra Needle Vibrator Motors?',
    answer:
      'Pavitra Industries manufactures heavy-duty needle vibrator drive motors from 1 HP to 3 HP in both single-phase (230V) and three-phase (415V) models, designed with rugged tubular steel roll cages for site durability.',
    category: 'Product-Specific',
    productSlugs: ['needle-vibrator-motors'],
    blogSlugs: ['how-to-choose-the-right-vibratory-motor', 'applications-of-vibratory-motors-in-construction-mining-food-processing'],
  },
  {
    id: 'prod-ndl-03',
    question: 'What needle poker sizes are compatible with these motors?',
    answer:
      'Our needle vibrator motors feature universal quick-connect couplings compatible with standard 25mm, 35mm, 40mm, 50mm, and 60mm diameter concrete needles and flexible shafts up to 6 meters in length.',
    category: 'Product-Specific',
    productSlugs: ['needle-vibrator-motors'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'prod-ndl-04',
    question: 'How do you prevent concrete needle vibrator motors from overheating on jobsites?',
    answer:
      'Ensure the motor casing and cooling fan grilles remain free of dried cement slurry buildup, avoid running the flexible shaft with sharp bends (keep bend radius > 300mm), and verify supply voltage at the end of long extension cables.',
    category: 'Product-Specific',
    productSlugs: ['needle-vibrator-motors'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'common-electric-motor-problems-and-troubleshooting'],
  },
  {
    id: 'prod-ndl-05',
    question: 'Can Pavitra needle vibrator motors be used for precast concrete manufacturing?',
    answer:
      'Yes, they are widely used in precast pipe factories, concrete sleeper casting yards, architectural precast panel facilities, and structural RCC slabs, columns, and foundations.',
    category: 'Product-Specific',
    productSlugs: ['needle-vibrator-motors'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'vibratory-motor-maintenance-guide'],
  },

  // 8. Cooling Tower Motor
  {
    id: 'prod-clt-01',
    question: 'What special features protect Pavitra Cooling Tower Motors against moisture?',
    answer:
      'Our cooling tower motors feature IP55/IP65 sealed enclosures, dual-lip V-ring shaft seals, multi-coat anti-corrosive epoxy polyurethane paint, sealed terminal boxes with neoprene gaskets, vacuum-pressure impregnated Class F/H windings, and brass condensation drain plugs.',
    category: 'Product-Specific',
    productSlugs: ['cooling-tower-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'prod-clt-02',
    question: 'What mounting orientation is standard for cooling tower fan motors?',
    answer:
      'Cooling tower motors are typically supplied in B5 Flange or V1 vertical shaft-down mounting with protective rain canopies (textile cowls) to prevent standing water ingress along the drive shaft into the front bearing.',
    category: 'Product-Specific',
    productSlugs: ['cooling-tower-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'prod-clt-03',
    question: 'Why are extended threaded shafts or stainless steel hardware used on cooling tower motors?',
    answer:
      'Direct-drive cooling tower axial fans mount directly to the motor shaft. An extended shaft accommodates heavy aerodynamic fan hubs, while 304/316 stainless steel fasteners prevent chemical rust seizure caused by treated recirculating evaporative water.',
    category: 'Product-Specific',
    productSlugs: ['cooling-tower-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-clt-04',
    question: 'What speeds (RPM) are recommended for cooling tower applications?',
    answer:
      'Most cooling tower fan motors operate at lower speeds (750 RPM or 1000 RPM, 8-pole or 6-pole) to ensure quiet aerodynamic fan tip speeds, avoid high blade stress, and maximize airflow efficiency.',
    category: 'Product-Specific',
    productSlugs: ['cooling-tower-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'prod-clt-05',
    question: 'What power range does Pavitra Industries offer for cooling tower motors?',
    answer:
      'We manufacture cooling tower motors from 0.5 HP to 30 HP, customized for HVAC chiller plants, chemical processing facilities, refineries, and power generation cooling circuits.',
    category: 'Product-Specific',
    productSlugs: ['cooling-tower-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'understanding-ac-induction-motors'],
  },

  // 9. Separation / Sepration Vibrator Motor
  {
    id: 'prod-sep-01',
    question: 'What is a separation vibrator motor and how is it used on vibro screens?',
    answer:
      'A separation vibrator motor is a precision unbalance motor designed specifically to drive vibratory sieves, rotary separators, and classification decks. It generates multi-plane vibrational energy that accelerates particle stratification and passes on-size particles through mesh while discharging oversize particles.',
    category: 'Product-Specific',
    productSlugs: ['sepration-vibrator-motor'],
    blogSlugs: ['how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },
  {
    id: 'prod-sep-02',
    question: 'How does lead angle adjustment affect separation on circular vibro sieves?',
    answer:
      'On vertical separation motors, adjusting the angular lead between top and bottom eccentric weights changes the material travel pattern: 0° lead creates direct radial outward discharge, 35° produces balanced spiral retention, and 70° to 90° increases mesh retention for ultra-fine filtration.',
    category: 'Product-Specific',
    productSlugs: ['sepration-vibrator-motor'],
    blogSlugs: ['how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors', 'unbalance-vibratory-motors-working-principle-applications'],
  },
  {
    id: 'prod-sep-03',
    question: 'Which industries use separation vibrator motors?',
    answer:
      'Key sectors include pharmaceutical powder sieving, spices and flour grading in food processing, ceramic slip filtering, mineral sand classification, plastics pellet screening, and chemical effluent solid-liquid separation.',
    category: 'Product-Specific',
    productSlugs: ['sepration-vibrator-motor'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },
  {
    id: 'prod-sep-04',
    question: 'What centrifugal force capacities do Pavitra separation motors provide?',
    answer:
      'Pavitra separation motors deliver centrifugal forces ranging from 150 kgf to 5,000 kgf across 2-pole (3000 RPM), 4-pole (1500 RPM), and 6-pole (1000 RPM) configurations to fit 24", 30", 36", 48", 60", and 72" circular separators.',
    category: 'Product-Specific',
    productSlugs: ['sepration-vibrator-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'prod-sep-05',
    question: 'How do Pavitra separation motors prevent screen blinding and clogging?',
    answer:
      'Our motors deliver crisp, high-frequency vertical acceleration that activates bouncing rubber balls or ultrasonic rings under the screen mesh, constantly dislodging near-size particles that cause mesh blinding.',
    category: 'Product-Specific',
    productSlugs: ['sepration-vibrator-motor'],
    blogSlugs: ['how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors', 'vibratory-motor-maintenance-guide'],
  },

  // 10. Customized / Customize Motor
  {
    id: 'prod-cst-01',
    question: 'What customization parameters can Pavitra Industries fulfill for OEM motor designs?',
    answer:
      'We customize shaft dimensions (tapered, splined, double-ended, hollow, stainless steel), non-standard voltage/frequency combinations (110V/220V/380V/460V, 60Hz), specialized mounting flanges (custom PCD/registers), dual-speed windings, and hazardous area enclosures.',
    category: 'Product-Specific',
    productSlugs: ['custmize-motor'],
    blogSlugs: ['how-to-choose-the-right-electric-motor', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'prod-cst-02',
    question: 'Can Pavitra manufacture flameproof / explosion-proof customized motors?',
    answer:
      'Yes, we engineer customized motors with robust explosion-proof enclosures rated for Zone 1 and Zone 2 hazardous areas (Gas Groups IIA, IIB, IIC), designed to contain internal sparks and withstand flammable industrial atmospheres.',
    category: 'Product-Specific',
    productSlugs: ['custmize-motor'],
    blogSlugs: ['complete-guide-to-industrial-electric-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-cst-03',
    question: 'What is the minimum order quantity (MOQ) for customized motor manufacturing?',
    answer:
      'We support both prototype development and large volume OEM production runs. Engineering evaluations and sample prototypes can be developed with short lead times from our Ahmedabad works.',
    category: 'Product-Specific',
    productSlugs: ['custmize-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'prod-cst-04',
    question: 'What technical details are needed when requesting a custom motor quotation?',
    answer:
      'Customers should provide required HP/kW, full-load RPM, supply voltage and phase, duty cycle (S1 to S8), ambient temperature, IP protection rating, mounting orientation, shaft dimensions with keyway details, and load inertia characteristics.',
    category: 'Product-Specific',
    productSlugs: ['custmize-motor'],
    blogSlugs: ['how-to-select-motor-hp-rpm-voltage-mounting-type', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'prod-cst-05',
    question: 'How are custom motors tested before dispatch?',
    answer:
      'Every custom motor undergoes routine testing at our Ahmedabad testing facility, including winding resistance, insulation resistance, high-voltage breakdown, no-load current/speed verification, dynamic balancing, and noise/vibration inspection.',
    category: 'Product-Specific',
    productSlugs: ['custmize-motor'],
    blogSlugs: ['understanding-ac-induction-motors', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },

  // 11. Top Flange Vibratory Motor
  {
    id: 'prod-tpf-01',
    question: 'What is a Top Flange Vibratory Motor and where is it installed?',
    answer:
      'A Top Flange Vibratory Motor features a precision-machined circular flange at the upper end of its body. It is bolted directly to the underside of vertical screening machines, bin hoppers, and compaction tables, transmitting vertical vibrational force into the processing chamber.',
    category: 'Product-Specific',
    productSlugs: ['top-flange-vibratory-motors'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'prod-tpf-02',
    question: 'What horsepower and centrifugal force range do top flange vibrators cover?',
    answer:
      'Pavitra Top Flange Vibratory Motors range from 0.25 HP to 10 HP with centrifugal forces up to 8,000 kgf, operating on 415V, 3-Phase, 50 Hz power with IP55/IP65 ingress sealing.',
    category: 'Product-Specific',
    productSlugs: ['top-flange-vibratory-motors'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'prod-tpf-03',
    question: 'How does a top flange motor prevent material leakage into internal components?',
    answer:
      'Our top flange motors feature hermetically sealed end covers, double-lipped oil seals with V-rings, and precision O-rings on the mounting register, completely isolating electrical components from dust and slurry.',
    category: 'Product-Specific',
    productSlugs: ['top-flange-vibratory-motors'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'vibratory-motor-maintenance-guide'],
  },
  {
    id: 'prod-tpf-04',
    question: 'What are the main advantages of top flange mounting over foot mounting?',
    answer:
      'Top flange mounting concentrates vibrational energy along the vertical axis without requiring complex fabricated cantilever brackets, saving structural footprint and eliminating torsional fatigue in the framework.',
    category: 'Product-Specific',
    productSlugs: ['top-flange-vibratory-motors'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },
  {
    id: 'prod-tpf-05',
    question: 'Can the vibration force of top flange motors be adjusted easily?',
    answer:
      'Yes, by unbolting the bottom protective weight cowl, operators can quickly access the eccentric counterweights and adjust the centrifugal force percentage from 0% to 100% using graduated scale marks.',
    category: 'Product-Specific',
    productSlugs: ['top-flange-vibratory-motors'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'vibratory-motor-maintenance-guide'],
  },

  // 12. Double Flange Vibratory Motor
  {
    id: 'prod-dbf-01',
    question: 'What is a Double Flange Vibratory Motor and what are its key advantages?',
    answer:
      'A Double Flange Vibratory Motor features robust mounting flanges machined on both ends of the stator casing. This dual-support mounting distributes intense dynamic reaction forces across two structural support planes, preventing casing twisting and extending bearing life under severe radial loads.',
    category: 'Product-Specific',
    productSlugs: ['double-flange-vibratory-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'prod-dbf-02',
    question: 'What power range is available for Pavitra Double Flange Vibratory Motors?',
    answer:
      'We manufacture Double Flange Vibratory Motors from 1 HP to 10 HP with centrifugal forces up to 12,000 kgf, specifically engineered for heavy vibrating screens and high-tonnage aggregate feeders.',
    category: 'Product-Specific',
    productSlugs: ['double-flange-vibratory-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'unbalance-vibratory-motors-working-principle-applications'],
  },
  {
    id: 'prod-dbf-03',
    question: 'What bearing configuration is used in double flange motors?',
    answer:
      'Pavitra double flange motors utilize heavy-duty NJ cylindrical roller bearings with machined brass cages and high radial load ratings, supported in precision-bored cast steel end bells.',
    category: 'Product-Specific',
    productSlugs: ['double-flange-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },
  {
    id: 'prod-dbf-04',
    question: 'Which industrial machinery utilizes double flange vibratory motors?',
    answer:
      'They are heavily deployed in heavy-duty linear quarry screens, coal dewatering screens, ore grading tables, foundry shakeouts, and large vibrating discharge tables in mining and steel plants.',
    category: 'Product-Specific',
    productSlugs: ['double-flange-vibratory-motor'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },
  {
    id: 'prod-dbf-05',
    question: 'How do you perform greasing on double flange vibratory motors?',
    answer:
      'Grease through the external hydraulic grease nipples using high-temperature, synthetic lithium-complex vibration grease at 1,000 to 1,500 operating hour intervals. Always avoid over-lubrication to prevent churning friction.',
    category: 'Product-Specific',
    productSlugs: ['double-flange-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },

  // 13. Center Flange Vibratory Motor
  {
    id: 'prod-cnf-01',
    question: 'What is a Center Flange Vibratory Motor and why is it used on Gyro Screens?',
    answer:
      'A Center Flange Vibratory Motor features a heavy mounting flange positioned centrally around its center of gravity. When mounted vertically in circular gyro screens, it provides balanced 3D multi-plane motion (horizontal, vertical, and tangential) for optimal powder sieving.',
    category: 'Product-Specific',
    productSlugs: ['center-flange-vibratory-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'how-vibratory-motors-are-used-in-vibrating-screens-feeders-conveyors'],
  },
  {
    id: 'prod-cnf-02',
    question: 'How do top and bottom eccentric weights work together on center flange motors?',
    answer:
      'The top weight controls horizontal throw (material speed from center to screen edge), while the bottom weight controls vertical throw and screen lift. Adjusting their angular relationship tunes the particle spiral path across the mesh.',
    category: 'Product-Specific',
    productSlugs: ['center-flange-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },
  {
    id: 'prod-cnf-03',
    question: 'What speed (RPM) is most effective for center flange gyro screen motors?',
    answer:
      'Center flange motors typically run at 1440 RPM (4-pole) for standard sizing, or 960 RPM (6-pole) for fragile materials, liquid dewatering, and pharmaceutical powders requiring gentle screening.',
    category: 'Product-Specific',
    productSlugs: ['center-flange-vibratory-motor'],
    blogSlugs: ['how-to-choose-the-right-vibratory-motor', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },
  {
    id: 'prod-cnf-04',
    question: 'What sizes of circular vibro sieves are compatible with Pavitra Center Flange Motors?',
    answer:
      'Our center flange gyro motors range from 0.25 HP to 5 HP, compatible with standard circular separators from 18 inches (450mm) to 72 inches (1800mm) diameter.',
    category: 'Product-Specific',
    productSlugs: ['center-flange-vibratory-motor'],
    blogSlugs: ['top-flange-vs-center-flange-vs-double-flange-vibratory-motors', 'applications-of-vibratory-motors-in-construction-mining-food-processing'],
  },
  {
    id: 'prod-cnf-05',
    question: 'What ingress protection rating is provided on center flange vibrators?',
    answer:
      'All Pavitra center flange motors are sealed to IP55 or IP65 with moisture-proof terminal boxes and high-integrity shaft seals, preventing liquid slip contamination in chemical and food plants.',
    category: 'Product-Specific',
    productSlugs: ['center-flange-vibratory-motor'],
    blogSlugs: ['vibratory-motor-maintenance-guide', 'top-flange-vs-center-flange-vs-double-flange-vibratory-motors'],
  },

  // 14. Micro Vibratory Motor
  {
    id: 'prod-mic-01',
    question: 'What power range and compact dimensions do Pavitra Micro Vibratory Motors offer?',
    answer:
      'Our ultra-compact PMV series Micro Vibratory Motors range from 15 Watts to 120 Watts (0.02 HP to 0.16 HP), weighing only 1.5 kg to 2.2 kg. They are available in 230V single-phase and 415V three-phase configurations.',
    category: 'Product-Specific',
    productSlugs: ['micro-vibratory-motor'],
    blogSlugs: ['what-is-a-vibratory-motor-working-principle-types-applications', 'how-to-choose-the-right-vibratory-motor'],
  },
  {
    id: 'prod-mic-02',
    question: 'What speeds and centrifugal forces do micro vibrators generate?',
    answer:
      'Operating at 3000 RPM (2-pole), micro vibrators generate centrifugal forces from 5 kgf to 100 kgf, providing high-frequency, low-amplitude oscillation ideal for small-scale material flow.',
    category: 'Product-Specific',
    productSlugs: ['micro-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'prod-mic-03',
    question: 'Where are micro vibratory motors primarily installed?',
    answer:
      'Common applications include small hoppers, powder dosing chutes, automated packaging machines, chemical micro-feeders, tablet counting tracks, and electronic parts orienters.',
    category: 'Product-Specific',
    productSlugs: ['micro-vibratory-motor'],
    blogSlugs: ['applications-of-vibratory-motors-in-construction-mining-food-processing', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },
  {
    id: 'prod-mic-04',
    question: 'Can the vibration force of micro vibratory motors be adjusted?',
    answer:
      'Yes, each micro vibrator features adjustable stainless steel eccentric weight plates under end caps, allowing users to fine-tune centrifugal force to prevent product damage or over-vibration.',
    category: 'Product-Specific',
    productSlugs: ['micro-vibratory-motor'],
    blogSlugs: ['unbalance-vibratory-motors-working-principle-applications', 'vibratory-motor-maintenance-guide'],
  },
  {
    id: 'prod-mic-05',
    question: 'Are micro vibratory motors rated for continuous industrial operation?',
    answer:
      'Yes, our micro vibratory motors are rated for continuous S1 duty with extruded aluminum or die-cast casings, Class F insulation, and lifetime lubricated deep groove ball bearings.',
    category: 'Product-Specific',
    productSlugs: ['micro-vibratory-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'what-is-a-vibratory-motor-working-principle-types-applications'],
  },

  // ==========================================
  // Category D: Buying and Maintenance FAQs
  // ==========================================
  {
    id: 'buy-01',
    question: 'What critical technical specifications should I verify before buying an industrial electric motor?',
    answer:
      'Before purchasing, verify: (1) Power output (HP or kW), (2) Supply voltage, frequency, and phase, (3) Synchronous and rated full-load RPM, (4) Mechanical mounting standard (B3, B5, B14, or B35), (5) Enclosure protection (IP55/IP65), (6) Insulation class (Class F/H), (7) Duty cycle (S1 continuous or intermittent), and (8) Driven machine shaft dimensions.',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'custmize-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'buy-02',
    question: 'How can I identify a reliable industrial motor manufacturer in India?',
    answer:
      'Look for established manufacturers with ISO 9001:2015 certification, in-house dynamic balancing and winding facilities, compliance with Indian Standards (IS:325 / IS:12615), transparent warranty policies, readily available spare parts, and proven manufacturing longevity like Pavitra Industries (serving Indian and global markets since 2008 from Ahmedabad).',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'unbalance-vibratory-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'how-to-choose-the-right-electric-motor'],
  },
  {
    id: 'buy-03',
    question: 'How often should an industrial motor undergo preventive maintenance inspections?',
    answer:
      'Conduct visual inspections weekly for dust buildup and audible noise. Perform monthly checks on mounting bolt torque, terminal box connections, and running current draw. Conduct quarterly greasing and vibration analysis, and test winding insulation resistance with a megohmmeter annually during scheduled plant maintenance.',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'unbalance-vibratory-motor'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'vibratory-motor-maintenance-guide'],
  },
  {
    id: 'buy-04',
    question: 'What are the most common causes of electric motor overheating?',
    answer:
      'Overheating typically results from: (1) Electrical supply undervoltage or overvoltage beyond ±10%, (2) Severe three-phase voltage unbalance > 1%, (3) Mechanical mechanical overloading on the driven shaft, (4) Blocked cooling fan cowl fins, (5) Bearing seizure due to contamination or incorrect greasing, and (6) Excessive starts per hour exceeding motor thermal capacity.',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'single-phase-electric-motor'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'understanding-ac-induction-motors'],
  },
  {
    id: 'buy-05',
    question: 'What causes excessive vibration in an electric motor and how can it be resolved?',
    answer:
      'Excessive vibration in standard electric motors is commonly caused by rotor unbalance, shaft misalignment with driven equipment, loose base foundation bolts, soft foot conditions, or worn bearing raceways. Perform laser alignment, check foundation rigidity, and conduct dynamic rotor balancing to restore vibration levels below IS:12075 limits.',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor'],
    blogSlugs: ['common-electric-motor-problems-and-troubleshooting', 'factors-to-consider-before-buying-industrial-electric-motor-in-india'],
  },
  {
    id: 'buy-06',
    question: 'How do you extend the service life of an industrial motor operating in dusty or humid environments?',
    answer:
      'Specify IP55 or IP65 sealed enclosures with epoxy-coated stator frames, install auxiliary shaft slingers or V-rings, keep cooling fins clean from dust blankets, ensure drainage plugs are clear to discharge condensation, and maintain proper bearing re-greasing schedules using moisture-resistant synthetic grease.',
    category: 'Buying & Maintenance',
    productSlugs: ['cooling-tower-motor', 'unbalance-vibratory-motor'],
    blogSlugs: ['how-to-select-the-right-motor-for-cooling-tower-applications', 'common-electric-motor-problems-and-troubleshooting'],
  },
  {
    id: 'buy-07',
    question: 'Which details must be submitted to receive a quick quotation from Pavitra Industries?',
    answer:
      'Provide your required motor type (Induction, Vibratory, Brake, Cooling Tower, etc.), HP/kW rating, RPM / Pole count, voltage and phase (415V 3-Ph or 230V 1-Ph), mounting arrangement (Foot, Flange, or Face), duty cycle, and any special shaft or protection requirements. Enquiries can be sent via our website form, email (salespavitramotor@gmail.com), or phone (+91 97249 25394).',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'custmize-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'how-to-select-motor-hp-rpm-voltage-mounting-type'],
  },
  {
    id: 'buy-08',
    question: 'Can Pavitra Industries replace broken or obsolete competitor motors?',
    answer:
      'Yes, because our motors conform to standard Indian Standards (IS:1231/IS:2223) and international IEC frame dimensions (shaft height, shaft diameter, bolt hole pitch, and flange registers), Pavitra motors directly replace obsolete or worn-out units from major manufacturers without requiring machine chassis alterations.',
    category: 'Buying & Maintenance',
    productSlugs: ['three-phase-induction-motor', 'unbalance-vibratory-motor'],
    blogSlugs: ['factors-to-consider-before-buying-industrial-electric-motor-in-india', 'how-to-choose-the-right-electric-motor'],
  },
];

// Helper Functions
export const faqCategories: FAQCategory[] = [
  'General Electric Motors',
  'Vibratory Motors',
  'Product-Specific',
  'Buying & Maintenance',
];

// Pre-indexed lookup maps for O(1) performance
const faqsByCategoryMap = new Map<FAQCategory, FAQItem[]>();
const faqsByProductMap = new Map<string, FAQItem[]>();
const faqsByBlogMap = new Map<string, FAQItem[]>();

faqCategories.forEach((cat) => {
  faqsByCategoryMap.set(
    cat,
    allFaqs.filter((f) => f.category === cat)
  );
});

// Fast search cache
type CachedFaq = {
  item: FAQItem;
  searchText: string;
};

const faqSearchCache: CachedFaq[] = allFaqs.map((item) => ({
  item,
  searchText: `${item.question} ${item.answer} ${item.category}`.toLowerCase(),
}));

export function getFaqsByCategory(category: FAQCategory): FAQItem[] {
  return faqsByCategoryMap.get(category) || [];
}

export function getFaqsForProduct(productSlug: string): FAQItem[] {
  // Normalize alias slugs
  const slug =
    productSlug === 'separation-vibrator-motor'
      ? 'sepration-vibrator-motor'
      : productSlug === 'customized-motor'
      ? 'custmize-motor'
      : productSlug;

  const cached = faqsByProductMap.get(slug);
  if (cached) return cached;

  // First pick the dedicated Product-Specific FAQs for this product
  const productSpecificFaqs = allFaqs.filter(
    (faq) => faq.category === 'Product-Specific' && faq.productSlugs?.includes(slug)
  );

  let result: FAQItem[];
  if (productSpecificFaqs.length >= 5) {
    result = productSpecificFaqs.slice(0, 5);
  } else {
    // Fallback to other matching FAQs if fewer than 5
    const otherFaqs = allFaqs.filter(
      (faq) => faq.category !== 'Product-Specific' && faq.productSlugs?.includes(slug)
    );
    result = [...productSpecificFaqs, ...otherFaqs].slice(0, 5);
  }

  faqsByProductMap.set(slug, result);
  return result;
}

export function getFaqsForBlog(blogSlug: string): FAQItem[] {
  const cached = faqsByBlogMap.get(blogSlug);
  if (cached) return cached;

  const result = allFaqs.filter((faq) => faq.blogSlugs?.includes(blogSlug)).slice(0, 5);
  faqsByBlogMap.set(blogSlug, result);
  return result;
}

export function searchFaqs(query: string, category?: string): FAQItem[] {
  const q = query.trim().toLowerCase();
  const hasCategory = Boolean(category && category !== 'All');

  if (!q && !hasCategory) return allFaqs;

  return faqSearchCache
    .filter(({ item, searchText }) => {
      if (hasCategory && item.category !== category) return false;
      if (!q) return true;
      return searchText.includes(q);
    })
    .map(({ item }) => item);
}
