import { ServiceCategory, Technician, Review, ServiceCity, Booking, PartnerApplication } from '../types';

export const CITIES_DATA: ServiceCity[] = [
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    state: 'Delhi / NCR',
    popularLocalities: ['Noida Sector 62', 'Gurgaon Cyber City', 'Dwarka Sector 12', 'Indirapuram', 'South Extension', 'Vasant Kunj', 'Greater Noida'],
    pincodes: ['110001', '110016', '110075', '201301', '122001', '122002', '201014'],
    activePros: 480,
    isAvailable: true,
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    popularLocalities: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City', 'Jayanagar', 'Marathahalli', 'Bellandur'],
    pincodes: ['560034', '560038', '560102', '560066', '560100', '560041'],
    activePros: 520,
    isAvailable: true,
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    popularLocalities: ['Andheri West', 'Bandra West', 'Powai', 'Thane West', 'Navi Mumbai (Vashi)', 'Kandivali East', 'Dadar'],
    pincodes: ['400053', '400050', '400076', '400601', '400703', '400101'],
    activePros: 450,
    isAvailable: true,
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    popularLocalities: ['Gachibowli', 'Madhapur (Hitec City)', 'Jubilee Hills', 'Kondapur', 'Kukatpally', 'Banjara Hills', 'Begumpet'],
    pincodes: ['500032', '500081', '500033', '500084', '500072'],
    activePros: 390,
    isAvailable: true,
  },
  {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    popularLocalities: ['Kothrud', 'Baner', 'Wakad', 'Hinjewadi', 'Viman Nagar', 'Kalyani Nagar', 'Aundh', 'Hadapsar'],
    pincodes: ['411038', '411045', '411057', '411014', '411007'],
    activePros: 340,
    isAvailable: true,
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    popularLocalities: ['Velachery', 'Anna Nagar', 'OMR (Thoraipakkam)', 'Adyar', 'T. Nagar', 'Porur', 'Mylapore'],
    pincodes: ['600042', '600040', '600096', '600020', '600017'],
    activePros: 290,
    isAvailable: true,
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    popularLocalities: ['Salt Lake Sector V', 'New Town', 'Ballygunge', 'South City', 'Rajarhat', 'Alipore'],
    pincodes: ['700091', '700156', '700019', '700068', '700027'],
    activePros: 260,
    isAvailable: true,
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    popularLocalities: ['Bodakdev', 'Satellite', 'Vastrapur', 'SG Highway', 'Prahlad Nagar', 'Navrangpura'],
    pincodes: ['380054', '380015', '380051', '380009'],
    activePros: 210,
    isAvailable: true,
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    popularLocalities: ['Vaishali Nagar', 'Malviya Nagar', 'Mansarovar', 'C-Scheme', 'Raja Park', 'Jagatpura'],
    pincodes: ['302021', '302017', '302020', '302001', '302004'],
    activePros: 180,
    isAvailable: true,
  }
];

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'ac-repair',
    name: 'AC Repair & Service',
    shortName: 'AC Service',
    tagline: 'Deep cleaning, gas refill, cooling diagnostics & installation',
    startingPrice: 499,
    iconName: 'AirVent',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    rating: 4.85,
    jobsDone: 42300,
    popularTags: ['Jet Service', 'Gas Leak Fix', 'Split AC', 'Installation'],
    description: 'Expert technicians for Split and Window ACs. 30-day post-service warranty with upfront transparent quote.',
    subServices: [
      {
        id: 'ac-deep-clean',
        name: 'AC Power Jet Deep Clean',
        category: 'ac-repair',
        description: '2x deeper cooling cleaning with high-pressure jet pump for indoor and outdoor units, filter wash and drainage clean.',
        price: 499,
        originalPrice: 699,
        durationMinutes: 45,
        rating: 4.88,
        reviewsCount: 14200,
        popular: true,
        inclusions: ['Indoor unit foam & jet wash', 'Outdoor condenser jet clean', 'Drain tray anti-fungal treatment', 'Cooling & airflow performance test'],
        exclusions: ['Spare parts replacement', 'Gas top-up (billed separately)']
      },
      {
        id: 'ac-gas-refill',
        name: 'AC Gas Check & Leak Fix',
        category: 'ac-repair',
        description: 'Complete nitrogen pressure leak test, brazing/repair and R32 / R410A / R22 gas refill.',
        price: 1899,
        originalPrice: 2499,
        durationMinutes: 60,
        rating: 4.79,
        reviewsCount: 8900,
        popular: true,
        inclusions: ['Nitrogen leak detection', 'Flaring and valve tight check', '100% genuine gas cylinder refill', 'Current amperage check'],
        exclusions: ['Compressor replacement']
      },
      {
        id: 'ac-install-uninstall',
        name: 'AC Installation & Dismantling',
        category: 'ac-repair',
        description: 'Certified bracket mounting, copper piping vacuum test, electrical connection and vibration-free setup.',
        price: 799,
        originalPrice: 1099,
        durationMinutes: 90,
        rating: 4.82,
        reviewsCount: 6500,
        inclusions: ['Wall bracket mounting', 'Core drilling standard check', 'Copper tube vacuuming', 'Initial start testing']
      },
      {
        id: 'ac-diagnosis',
        name: 'AC Breakdown Diagnosis & Inspection',
        category: 'ac-repair',
        description: 'Detailed check of PCB, capacitor, fan motor, coil freeze or water leakage. Minimum visit fee waived if repaired.',
        price: 249,
        originalPrice: 399,
        durationMinutes: 30,
        rating: 4.75,
        reviewsCount: 4300,
        inclusions: ['Full multi-point electrical diagnosis', 'Upfront quotation before any repair work']
      }
    ]
  },
  {
    id: 'electrician',
    name: 'Electrician',
    shortName: 'Electrician',
    tagline: 'Fan, lights, switchboard, MCB, wiring & appliance setup',
    startingPrice: 199,
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
    rating: 4.82,
    jobsDone: 51200,
    popularTags: ['Fan Repair', 'Switchboard', 'MCB Tripping', 'Wiring'],
    description: 'Licensed, background-verified electricians with specialized safety gear and modern fault detection tools.',
    subServices: [
      {
        id: 'elec-general-visit',
        name: 'Electrician Diagnostic Visit & Minor Fix',
        category: 'electrician',
        description: 'Inspection and repair of minor electrical faults, socket test, voltage check and quick fixes.',
        price: 199,
        originalPrice: 299,
        durationMinutes: 30,
        rating: 4.81,
        reviewsCount: 18900,
        popular: true,
        inclusions: ['Complete safety inspection', 'Minor tightening and spark fix', '30-day warranty']
      },
      {
        id: 'elec-fan-install',
        name: 'Ceiling / Exhaust Fan Installation & Repair',
        category: 'electrician',
        description: 'New fan hanging, regulator connection, capacitor replacement or noisy fan bearing adjustment.',
        price: 249,
        originalPrice: 349,
        durationMinutes: 35,
        rating: 4.87,
        reviewsCount: 9400,
        popular: true,
        inclusions: ['Rod assembly', 'Safety hook testing', 'Speed regulator connection']
      },
      {
        id: 'elec-switchboard',
        name: 'Switchboard & Socket Installation (up to 3 points)',
        category: 'electrician',
        description: 'Installation of modular switch plate, power socket (16A/6A) for geyser/AC, and fuse check.',
        price: 299,
        originalPrice: 450,
        durationMinutes: 40,
        rating: 4.83,
        reviewsCount: 7600,
        inclusions: ['Wire stripping & earthing connection', 'Flush plate mounting']
      },
      {
        id: 'elec-mcb-tripping',
        name: 'MCB & Inverter / Fuse Tripping Fix',
        category: 'electrician',
        description: 'Fix frequent short circuits, load distribution, inverter backup wiring and MCB replacement.',
        price: 399,
        originalPrice: 599,
        durationMinutes: 60,
        rating: 4.80,
        reviewsCount: 5200,
        inclusions: ['Neutral loop tracing', 'Phase balancing check', 'Safe high-current testing']
      }
    ]
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    shortName: 'Plumbing',
    tagline: 'Tap repair, drain blockage, geyser piping & toilet fitting',
    startingPrice: 199,
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80',
    rating: 4.80,
    jobsDone: 39800,
    popularTags: ['Tap Leakage', 'Blockage', 'Flush Repair', 'Water Tank'],
    description: 'Expert plumbers with heavy-duty tools for instant leak stoppage, pipe unclogging, and sanitary installations.',
    subServices: [
      {
        id: 'plumb-leakage-fix',
        name: 'Tap / Mixer / Jet Spray Repair & Replacement',
        category: 'plumbing',
        description: 'Fix dripping faucets, replace washer/spindle, fix hand health faucet or install new bathroom mixer.',
        price: 199,
        originalPrice: 299,
        durationMinutes: 30,
        rating: 4.84,
        reviewsCount: 16100,
        popular: true,
        inclusions: ['Teflon sealing', 'Flow rate testing', 'Washer check']
      },
      {
        id: 'plumb-drain-unblock',
        name: 'Kitchen Sink / Bathroom Drain Unblocking',
        category: 'plumbing',
        description: 'High-power manual or chemical declogging of choked waste pipes, floor traps, and sinks.',
        price: 349,
        originalPrice: 499,
        durationMinutes: 45,
        rating: 4.79,
        reviewsCount: 11200,
        popular: true,
        inclusions: ['P-trap dismantling & wash', 'Sludge & hair removal', 'Free-flow drain clearance']
      },
      {
        id: 'plumb-toilet-flush',
        name: 'Toilet Flush Tank / Seat Cover Fix',
        category: 'plumbing',
        description: 'Repair continuously running flush valve, siphon replacement or new western commode seat fitting.',
        price: 299,
        originalPrice: 449,
        durationMinutes: 40,
        rating: 4.78,
        reviewsCount: 6800,
        inclusions: ['Inlet float ball adjustment', 'Silicone gasket alignment']
      },
      {
        id: 'plumb-motor-pump',
        name: 'Water Motor / Pressure Pump & Tank Connection',
        category: 'plumbing',
        description: 'Diagnose non-lifting motor, air lock clearance, bypass valve installation or overhead tank fitting.',
        price: 499,
        originalPrice: 749,
        durationMinutes: 60,
        rating: 4.76,
        reviewsCount: 4500,
        inclusions: ['Non-return valve check', 'Air bleeding and pressure test']
      }
    ]
  },
  {
    id: 'cleaning',
    name: 'Home Cleaning',
    shortName: 'Home Cleaning',
    tagline: 'Deep home, kitchen, bathroom & sofa sanitization',
    startingPrice: 699,
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    rating: 4.88,
    jobsDone: 34100,
    popularTags: ['Full Home', 'Bathroom Clean', 'Kitchen Degrease', 'Sofa Spa'],
    description: 'Eco-friendly Taski chemicals, industrial single-disc scrubbing machines, and microfiber sanitization.',
    subServices: [
      {
        id: 'clean-bathroom-deep',
        name: 'Intense Bathroom Cleaning (Per Washroom)',
        category: 'cleaning',
        description: 'Hard water tile stain removal, commode descaling, mirror shine, chrome buffing and drain odor neutralizer.',
        price: 499,
        originalPrice: 699,
        durationMinutes: 60,
        rating: 4.89,
        reviewsCount: 19800,
        popular: true,
        inclusions: ['Tile grout deep scrub', 'Taps and shower chrome buffing', 'Exhaust & cobweb removal', 'Sanitizing fragrance treatment']
      },
      {
        id: 'clean-kitchen-deep',
        name: 'Modular Kitchen Deep Degrease',
        category: 'cleaning',
        description: 'Complete oil & grease extraction from kitchen tiles, chimney exterior, gas stove, cabinets & sink.',
        price: 999,
        originalPrice: 1499,
        durationMinutes: 90,
        rating: 4.86,
        reviewsCount: 8700,
        popular: true,
        inclusions: ['Degreasing chemical application', 'Cabinet shelves wipe (empty)', 'Slab & backsplash buffing']
      },
      {
        id: 'clean-full-home-1bhk',
        name: 'Full Home Deep Cleaning (1 BHK / 2 BHK / 3 BHK)',
        category: 'cleaning',
        description: 'Comprehensive top-to-bottom dusting, mechanized floor scrubbing, balcony, doors, windows & dry vacuuming.',
        price: 1999,
        originalPrice: 2799,
        durationMinutes: 180,
        rating: 4.91,
        reviewsCount: 7400,
        popular: true,
        inclusions: ['All rooms mechanized floor buffing', 'Ceiling fans, switchboards & light dusting', 'Glass windows & door frames', 'Cobweb and balcony wash']
      },
      {
        id: 'clean-sofa-spa',
        name: 'Fabric / Leather Sofa Shampooing (3 Seater)',
        category: 'cleaning',
        description: 'High-power wet extraction, stain lifting foam wash and dust-mite allergen removal.',
        price: 799,
        originalPrice: 1199,
        durationMinutes: 60,
        rating: 4.87,
        reviewsCount: 5600,
        inclusions: ['Dry vacuum dust extraction', 'Foam brush shampooing', 'Moisture suction extraction']
      }
    ]
  },
  {
    id: 'ro-service',
    name: 'RO Service',
    shortName: 'RO Water Purifier',
    tagline: 'Filter change, membrane replacement, TDS adjustment & service',
    startingPrice: 299,
    iconName: 'Droplets',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=800&q=80',
    rating: 4.84,
    jobsDone: 28400,
    popularTags: ['TDS Check', 'Filter Kit', 'Membrane', 'Kent/Aquaguard'],
    description: 'Certified water purifier technicians for all brands (Kent, Aquaguard, Pureit, Livpure, Havells, Blue Star).',
    subServices: [
      {
        id: 'ro-general-service',
        name: 'RO General Checkup & Complete Service',
        category: 'ro-service',
        description: 'TDS input & output measurement, sediment filter wash, booster pump pressure check, tank sanitization.',
        price: 299,
        originalPrice: 499,
        durationMinutes: 30,
        rating: 4.82,
        reviewsCount: 12500,
        popular: true,
        inclusions: ['Pre-filter spun candle clean', 'TDS water quality check', 'Pipeline leakage inspection']
      },
      {
        id: 'ro-complete-filter-change',
        name: 'Complete RO Filter Replacement Kit (Genuine 4-in-1)',
        category: 'ro-service',
        description: 'New Sediment filter, Carbon block, Post-carbon & Mineral cartridge with 100% genuine sealed parts.',
        price: 1399,
        originalPrice: 1899,
        durationMinutes: 45,
        rating: 4.88,
        reviewsCount: 8900,
        popular: true,
        inclusions: ['All 4 NSF-approved filters', 'Pre-filter outer candle included', '6-month warranty on filters']
      },
      {
        id: 'ro-membrane-change',
        name: 'RO Membrane (75/80 GPD) Replacement',
        category: 'ro-service',
        description: 'High rejection RO membrane change for high TDS water (suitable up to 2500 TDS) with flow restrictor check.',
        price: 1599,
        originalPrice: 2199,
        durationMinutes: 40,
        rating: 4.85,
        reviewsCount: 5100,
        inclusions: ['High TDS RO membrane', 'FR-450 flow restrictor', 'TDS calibration']
      }
    ]
  },
  {
    id: 'refrigerator',
    name: 'Refrigerator Repair',
    shortName: 'Refrigerator',
    tagline: 'Cooling issues, compressor, defrosting, gas leak & PCB repair',
    startingPrice: 249,
    iconName: 'Refrigerator',
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
    rating: 4.79,
    jobsDone: 21900,
    popularTags: ['Not Cooling', 'Gas Charging', 'Inverter PCB', 'Single/Double Door'],
    description: 'Expert diagnostics for Single Door, Double Door, Side-by-Side and Inverter Refrigerators (LG, Samsung, Whirlpool, Haier, Godrej).',
    subServices: [
      {
        id: 'fridge-diagnostic-visit',
        name: 'Refrigerator Inspection & Diagnosis',
        category: 'refrigerator',
        description: 'Diagnostic check for no cooling, excessive ice buildup, noise, water leakage or sensor malfunction.',
        price: 249,
        originalPrice: 399,
        durationMinutes: 30,
        rating: 4.78,
        reviewsCount: 9800,
        popular: true,
        inclusions: ['Electrical & refrigerant check', 'Upfront quotation prior to repairs', 'Visit fee adjusted if repaired']
      },
      {
        id: 'fridge-gas-charging',
        name: 'Refrigerator Gas Charging & Choke Removal',
        category: 'refrigerator',
        description: 'Suction line flushing, capillary filter drier replacement, nitrogen test & R600a/R134a gas charging.',
        price: 1699,
        originalPrice: 2299,
        durationMinutes: 60,
        rating: 4.83,
        reviewsCount: 5700,
        popular: true,
        inclusions: ['Genuine hydrocarbon / eco refrigerant', 'Copper brazing check', 'Thermostat freeze test']
      },
      {
        id: 'fridge-thermostat-relay',
        name: 'Thermostat / Relay / Capacitor Replacement',
        category: 'refrigerator',
        description: 'Fix intermittent tripping, click-noise from compressor, or constant run with new OEM relay kit.',
        price: 599,
        originalPrice: 850,
        durationMinutes: 35,
        rating: 4.80,
        reviewsCount: 4200,
        inclusions: ['Original start relay', 'Overload protector (OLP)', '30-day warranty']
      }
    ]
  },
  {
    id: 'washing-machine',
    name: 'Washing Machine Repair',
    shortName: 'Washing Machine',
    tagline: 'Drum rotation, vibration, water inlet/drain error & PCB',
    startingPrice: 249,
    iconName: 'WashingMachine',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    rating: 4.81,
    jobsDone: 26300,
    popularTags: ['Front Load', 'Top Load', 'Drum Jam', 'Drain Motor'],
    description: 'Specialists in Fully Automatic Top Load, Front Load, and Semi-Automatic machines (IFB, Bosch, LG, Samsung, Whirlpool).',
    subServices: [
      {
        id: 'wm-diagnostic-visit',
        name: 'Washing Machine Fault Diagnosis & Inspection',
        category: 'washing-machine',
        description: 'Diagnostic for error codes (IE, OE, dE, UE), water overflow, drum not spinning, or extreme vibrations.',
        price: 249,
        originalPrice: 399,
        durationMinutes: 30,
        rating: 4.80,
        reviewsCount: 11400,
        popular: true,
        inclusions: ['Full mechanical & electronic PCB check', 'Price estimate upfront']
      },
      {
        id: 'wm-drain-inlet-valve',
        name: 'Drain Motor / Inlet Water Valve Repair',
        category: 'washing-machine',
        description: 'Fix slow water filling or machine not draining water with new heavy-duty magnetic valve.',
        price: 599,
        originalPrice: 899,
        durationMinutes: 40,
        rating: 4.83,
        reviewsCount: 6800,
        inclusions: ['Filter debris clear', 'Solenoid valve replacement & testing']
      },
      {
        id: 'wm-drum-descaling',
        name: 'Automatic Washing Machine Drum Deep Descale Spa',
        category: 'washing-machine',
        description: 'Intense chemical cleaning of outer and inner tub to remove detergent scale, hard water crust and odor.',
        price: 449,
        originalPrice: 650,
        durationMinutes: 45,
        rating: 4.87,
        reviewsCount: 7100,
        popular: true,
        inclusions: ['Industrial scale dissolver wash', 'Lint trap clean', 'Rubber door gasket mold wipe']
      }
    ]
  },
  {
    id: 'carpenter',
    name: 'Carpenter',
    shortName: 'Carpenter',
    tagline: 'Door lock, modular hinges, bed assembly, furniture repair',
    startingPrice: 199,
    iconName: 'Hammer',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    rating: 4.83,
    jobsDone: 31700,
    popularTags: ['Door Lock', 'Hinges', 'Bed Assembly', 'Drawer Slider'],
    description: 'Skilled woodwork craftsmen for smooth door alignment, hydraulic hinge repairs, lock fitting and custom installations.',
    subServices: [
      {
        id: 'carp-door-lock-fix',
        name: 'Door Lock / Handle / Latch Repair & Installation',
        category: 'carpenter',
        description: 'Install or repair main door mortise locks, cylindrical bedroom knobs, tower bolts, or magnetic catches.',
        price: 249,
        originalPrice: 350,
        durationMinutes: 30,
        rating: 4.85,
        reviewsCount: 13900,
        popular: true,
        inclusions: ['Chisel groove adjustment', 'Smooth key turn check', '30-day rework warranty']
      },
      {
        id: 'carp-hydraulic-hinge',
        name: 'Cupboard / Modular Kitchen Hinge & Channel Repair',
        category: 'carpenter',
        description: 'Fix sagging cabinet doors, replace rusted soft-close hydraulic hinges or telescope drawer channels.',
        price: 299,
        originalPrice: 420,
        durationMinutes: 40,
        rating: 4.82,
        reviewsCount: 8400,
        popular: true,
        inclusions: ['Alignment & leveling', 'Telescopic drawer slider adjustment']
      },
      {
        id: 'carp-bed-furniture-assembly',
        name: 'Bed / Wardrobe / Table Assembly & Dismantling',
        category: 'carpenter',
        description: 'Assembly of IKEA, Urban Ladder, Pepperfry or Nilkamal furniture (King/Queen hydraulic bed, 3-door wardrobe).',
        price: 699,
        originalPrice: 999,
        durationMinutes: 90,
        rating: 4.88,
        reviewsCount: 6200,
        inclusions: ['Hydraulic lifter assembly', 'Structural tightening & level testing']
      }
    ]
  }
];

export const TECHNICIANS_DATA: Technician[] = [
  {
    id: 'tech-001',
    name: 'Rajesh Kumar',
    phone: '+91 98112 45890',
    email: 'rajesh.k@homefix.in',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'ac-repair',
    categoryName: 'AC Repair & Service',
    experienceYears: 8,
    rating: 4.92,
    completedJobs: 1420,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Noida Sector 62', 'Indirapuram', 'South Extension', 'Dwarka Sector 12'],
    city: 'Delhi NCR',
    badges: ['Top Rated Pro', 'Police Verified', 'HVAC Certified'],
    joinedDate: '2023-02-15'
  },
  {
    id: 'tech-002',
    name: 'Suresh Verma',
    phone: '+91 98721 88341',
    email: 'suresh.v@homefix.in',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'electrician',
    categoryName: 'Electrician',
    experienceYears: 10,
    rating: 4.89,
    completedJobs: 1890,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield'],
    city: 'Bengaluru',
    badges: ['Master Wireman', 'Safety Certified', 'Quick Responder'],
    joinedDate: '2022-11-10'
  },
  {
    id: 'tech-003',
    name: 'Amit Sharma',
    phone: '+91 97654 32190',
    email: 'amit.s@homefix.in',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'plumbing',
    categoryName: 'Plumbing',
    experienceYears: 7,
    rating: 4.86,
    completedJobs: 1150,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Andheri West', 'Bandra West', 'Powai', 'Thane West'],
    city: 'Mumbai',
    badges: ['Leakage Specialist', 'Police Verified'],
    joinedDate: '2023-05-20'
  },
  {
    id: 'tech-004',
    name: 'Mohammad Asif',
    phone: '+91 99887 76655',
    email: 'asif.m@homefix.in',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'ro-service',
    categoryName: 'RO Service',
    experienceYears: 6,
    rating: 4.88,
    completedJobs: 980,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Gachibowli', 'Madhapur', 'Jubilee Hills', 'Kondapur'],
    city: 'Hyderabad',
    badges: ['Water Quality Expert', 'Genuine Parts Assured'],
    joinedDate: '2023-08-01'
  },
  {
    id: 'tech-005',
    name: 'Sunita & Team (Led by Sunita Devi)',
    phone: '+91 98450 11223',
    email: 'sunita.d@homefix.in',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'cleaning',
    categoryName: 'Home Cleaning',
    experienceYears: 9,
    rating: 4.95,
    completedJobs: 2100,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Kothrud', 'Baner', 'Wakad', 'Hinjewadi'],
    city: 'Pune',
    badges: ['Eco-Clean Champion', '5-Star Hospitality Pro'],
    joinedDate: '2022-09-18'
  },
  {
    id: 'tech-006',
    name: 'Dinesh Patel',
    phone: '+91 98250 99887',
    email: 'dinesh.p@homefix.in',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'refrigerator',
    categoryName: 'Refrigerator Repair',
    experienceYears: 12,
    rating: 4.84,
    completedJobs: 1670,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Bodakdev', 'Satellite', 'Vastrapur', 'SG Highway'],
    city: 'Ahmedabad',
    badges: ['Inverter Specialist', 'OEM Certified'],
    joinedDate: '2022-06-12'
  },
  {
    id: 'tech-007',
    name: 'Karthik Raman',
    phone: '+91 94441 55667',
    email: 'karthik.r@homefix.in',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'washing-machine',
    categoryName: 'Washing Machine Repair',
    experienceYears: 8,
    rating: 4.87,
    completedJobs: 1340,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Velachery', 'Anna Nagar', 'OMR', 'Adyar'],
    city: 'Chennai',
    badges: ['Front-Load Pro', 'Quick Fixer'],
    joinedDate: '2023-01-25'
  },
  {
    id: 'tech-008',
    name: 'Harpreet Singh',
    phone: '+91 98140 33445',
    email: 'harpreet.s@homefix.in',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    serviceCategory: 'carpenter',
    categoryName: 'Carpenter',
    experienceYears: 11,
    rating: 4.90,
    completedJobs: 1530,
    verificationStatus: 'verified',
    availability: 'available',
    serviceAreas: ['Gurgaon Cyber City', 'South Extension', 'Vasant Kunj'],
    city: 'Delhi NCR',
    badges: ['Master Craftsman', 'Modular Fitting Specialist'],
    joinedDate: '2022-10-05'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'HF-89241',
    serviceCategory: 'ac-repair',
    categoryName: 'AC Repair & Service',
    items: [
      {
        subService: SERVICES_DATA[0].subServices[0],
        quantity: 2
      },
      {
        subService: SERVICES_DATA[0].subServices[1],
        quantity: 1
      }
    ],
    customer: {
      name: 'Rohan Deshmukh',
      phone: '9876543210',
      email: 'rohan.d@gmail.com'
    },
    address: {
      houseNo: 'Flat 402, Sunshine Heights',
      area: 'HSR Layout Sector 2',
      city: 'Bengaluru',
      pincode: '560102',
      landmark: 'Opposite BDA Complex'
    },
    scheduledDate: '2026-08-20',
    timeSlot: '10:00 AM - 01:00 PM',
    status: 'on_the_way',
    otp: '4829',
    totalAmount: 2897,
    visitingFee: 0,
    safetyFee: 49,
    discount: 150,
    couponCode: 'WELCOME150',
    finalAmount: 2796,
    paymentMethod: 'upi_after_service',
    paymentStatus: 'pending',
    assignedTechnician: TECHNICIANS_DATA[0],
    createdAt: '2026-08-19T09:15:00.000Z',
    specialInstructions: 'Please ring bell twice, indoor split AC has water dripping issue.',
    isEmergency: false,
    statusUpdates: [
      {
        status: 'received',
        timestamp: '2026-08-19 09:15 AM',
        note: 'Booking confirmed by customer'
      },
      {
        status: 'assigned',
        timestamp: '2026-08-19 09:30 AM',
        note: 'Technician Rajesh Kumar (HVAC Expert) assigned'
      },
      {
        status: 'on_the_way',
        timestamp: '2026-08-19 10:15 AM',
        note: 'Technician is en route (Estimated arrival in 18 mins)'
      }
    ]
  },
  {
    id: 'HF-73109',
    serviceCategory: 'cleaning',
    categoryName: 'Home Cleaning',
    items: [
      {
        subService: SERVICES_DATA[3].subServices[2],
        quantity: 1
      }
    ],
    customer: {
      name: 'Pooja Iyer',
      phone: '9820011223',
      email: 'pooja.iyer@outlook.com'
    },
    address: {
      houseNo: 'Villa 18, Palm Meadows',
      area: 'Whitefield',
      city: 'Bengaluru',
      pincode: '560066',
      landmark: 'Near Forum Shantiniketan'
    },
    scheduledDate: '2026-08-19',
    timeSlot: '02:00 PM - 05:00 PM',
    status: 'in_progress',
    otp: '7154',
    totalAmount: 1999,
    visitingFee: 0,
    safetyFee: 49,
    discount: 100,
    couponCode: 'HOMEFIX100',
    finalAmount: 1948,
    paymentMethod: 'cash_after_service',
    paymentStatus: 'pending',
    assignedTechnician: TECHNICIANS_DATA[4],
    createdAt: '2026-08-19T08:00:00.000Z',
    isEmergency: false,
    statusUpdates: [
      {
        status: 'received',
        timestamp: '2026-08-19 08:00 AM',
        note: 'Booking registered'
      },
      {
        status: 'assigned',
        timestamp: '2026-08-19 08:25 AM',
        note: 'Sunita & Team assigned'
      },
      {
        status: 'on_the_way',
        timestamp: '2026-08-19 01:30 PM',
        note: 'Team en route with deep cleaning equipment'
      },
      {
        status: 'in_progress',
        timestamp: '2026-08-19 02:05 PM',
        note: 'Service started with single-disc scrubbing'
      }
    ]
  },
  {
    id: 'HF-51204',
    serviceCategory: 'electrician',
    categoryName: 'Electrician',
    items: [
      {
        subService: SERVICES_DATA[1].subServices[3],
        quantity: 1
      }
    ],
    customer: {
      name: 'Vikas Malhotra',
      phone: '9910088776',
      email: 'vikas.m@gmail.com'
    },
    address: {
      houseNo: 'B-142, Sector 15',
      area: 'Noida',
      city: 'Delhi NCR',
      pincode: '201301',
      landmark: 'Near Metro Station'
    },
    scheduledDate: '2026-08-18',
    timeSlot: '04:00 PM - 06:00 PM',
    status: 'completed',
    otp: '3190',
    totalAmount: 399,
    visitingFee: 0,
    safetyFee: 49,
    discount: 50,
    finalAmount: 398,
    paymentMethod: 'online_paid',
    paymentStatus: 'paid',
    assignedTechnician: TECHNICIANS_DATA[1],
    createdAt: '2026-08-18T13:00:00.000Z',
    isEmergency: true,
    statusUpdates: [
      {
        status: 'received',
        timestamp: '2026-08-18 01:00 PM',
        note: 'Emergency electrician requested'
      },
      {
        status: 'assigned',
        timestamp: '2026-08-18 01:05 PM',
        note: 'Technician Suresh Verma dispatched'
      },
      {
        status: 'on_the_way',
        timestamp: '2026-08-18 01:20 PM',
        note: 'Arrived at location'
      },
      {
        status: 'in_progress',
        timestamp: '2026-08-18 01:45 PM',
        note: 'MCB tripping resolved and phase balanced'
      },
      {
        status: 'completed',
        timestamp: '2026-08-18 02:30 PM',
        note: 'Job verified by customer, 30-day warranty active'
      }
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Ananya Sen',
    city: 'Bengaluru',
    serviceName: 'AC Power Jet Deep Clean',
    rating: 5,
    comment: 'The jet cleaning made a massive difference! My split AC had barely any cooling before, but Rajesh cleaned both units thoroughly with zero mess on the wall. Upfront pricing and super professional.',
    date: '3 days ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-2',
    customerName: 'Vikramaditya Roy',
    city: 'Delhi NCR',
    serviceName: 'MCB & Inverter Wiring Fix',
    rating: 5,
    comment: 'Booked emergency service at 8 PM when my main power tripped. The electrician arrived in 35 minutes with proper testing tools. Found the neutral wire leak in 10 minutes. Lifesaver!',
    date: '1 week ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-3',
    customerName: 'Meenakshi Sundaram',
    city: 'Chennai',
    serviceName: 'Intense Bathroom Deep Cleaning',
    rating: 5,
    comment: 'Removed 2-year-old hard water scale stains completely from tiles and glass partition. The team was masked, polite, and carried all professional Taski chemicals.',
    date: '2 weeks ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-4',
    customerName: 'Sanjay Chawla',
    city: 'Mumbai',
    serviceName: 'RO Filter 4-in-1 Replacement',
    rating: 5,
    comment: 'Genuine sealed filters with TDS tested right before my eyes. Output TDS came down from 380 to 45. Much cheaper than brand service center and booked in 2 minutes.',
    date: '2 weeks ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-5',
    customerName: 'Tanvi Agarwal',
    city: 'Pune',
    serviceName: 'Cupboard Hinge & Hydraulic Repair',
    rating: 5,
    comment: 'The carpenter fixed three soft-close hinges in my modular kitchen that local handymen couldn’t align. Very clean work and zero dust left behind.',
    date: '3 weeks ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-6',
    customerName: 'Aditya Kulkarni',
    city: 'Hyderabad',
    serviceName: 'Washing Machine Drum Descale',
    rating: 5,
    comment: 'My front-load machine had bad odor and was vibrating heavily. Dinesh serviced the drain pump and descaled the drum. Runs whisper quiet now.',
    date: '1 month ago',
    verified: true,
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  }
];

export const INITIAL_PARTNERS: PartnerApplication[] = [
  {
    id: 'PA-101',
    name: 'Manoj Kumar Sharma',
    phone: '9810987654',
    serviceCategory: 'plumbing',
    experienceYears: 6,
    city: 'Delhi NCR',
    areasServed: 'Noida Sector 50, 62, Indirapuram, Vaishali',
    idProofType: 'Aadhaar Card',
    idProofNumber: 'XXXX-XXXX-9182',
    status: 'pending',
    appliedDate: '2026-08-18'
  },
  {
    id: 'PA-102',
    name: 'Balaji Natarajan',
    phone: '9444012345',
    serviceCategory: 'electrician',
    experienceYears: 9,
    city: 'Chennai',
    areasServed: 'Velachery, OMR, Guindy, Adyar',
    idProofType: 'Aadhaar Card + ITI Electrician Certificate',
    idProofNumber: 'XXXX-XXXX-4510',
    status: 'approved',
    appliedDate: '2026-08-16'
  }
];
