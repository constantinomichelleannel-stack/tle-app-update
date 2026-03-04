import { Question, StudyMaterial, Lecture, ReviewMaterial } from './types';

export const STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'carpentry',
    title: 'Carpentry & Woodworking',
    category: 'Industrial Arts',
    icon: 'Hammer',
    content: `
# Carpentry Basics
Carpentry is a skilled trade and a craft in which the primary work performed is the cutting, shaping and installation of building materials during the construction of buildings, ships, timber bridges, concrete formwork, etc.

## Essential Tools
- **Measuring Tools**: Pull-push rule, Zigzag rule, Steel square.
- **Marking Tools**: Pencil, Marking gauge, Chalk line.
- **Cutting Tools**: Crosscut saw, Rip saw, Back saw, Coping saw.
- **Driving Tools**: Claw hammer, Mallet, Screwdriver.
- **Boring Tools**: Hand drill, Auger bit, Expansive bit.

## Common Wood Joints
- Butt Joint
- Lap Joint
- Mortise and Tenon
- Dovetail Joint
    `
  },
  {
    id: 'electricity',
    title: 'Basic Electricity',
    category: 'Industrial Arts',
    icon: 'Zap',
    content: `
# Basic Electricity
Understanding electricity is crucial for industrial arts. It involves the flow of electrons through a conductor.

## Key Concepts
- **Voltage (V)**: Electrical pressure (measured in Volts).
- **Current (I)**: Flow of electrons (measured in Amperes).
- **Resistance (R)**: Opposition to flow (measured in Ohms).
- **Ohm's Law**: V = I × R

## Electrical Tools
- Pliers (Side cutting, Long nose, Combination)
- Wire Strippers
- Multimeter
- Circuit Tester

## Safety Rules
1. Never work on live circuits.
2. Use insulated tools.
3. Wear personal protective equipment (PPE).
    `
  },
  {
    id: 'metalwork',
    title: 'Metalwork & Welding',
    category: 'Industrial Arts',
    icon: 'Wrench',
    content: `
# Metalwork Basics
Metalworking is the process of working with metals to create individual parts, assemblies, or large-scale structures.

## Common Metals
- **Ferrous**: Contains iron (e.g., Steel, Cast Iron).
- **Non-Ferrous**: Does not contain iron (e.g., Aluminum, Copper, Brass).

## Welding Processes
- **SMAW**: Shielded Metal Arc Welding (Stick welding).
- **GMAW**: Gas Metal Arc Welding (MIG).
- **GTAW**: Gas Tungsten Arc Welding (TIG).

## Safety in Welding
- Welding helmet with proper shade.
- Leather gloves and apron.
- Proper ventilation.
    `
  },
  {
    id: 'careers',
    title: 'Career Choices in Industrial Arts',
    category: 'Industrial Arts',
    icon: 'Briefcase',
    content: `
# Career Choices in Industrial Arts
Industrial Arts education opens many doors to skilled trades and professional careers. Here are some of the most common career paths:

## 1. Construction & Carpentry
- **Carpenter**: Building and repairing structures.
- **Cabinet Maker**: Crafting high-quality furniture and cabinetry.
- **Construction Manager**: Overseeing large-scale building projects.

## 2. Electrical & Electronics
- **Electrician**: Installing and maintaining electrical systems in buildings.
- **Electrical Engineer**: Designing complex electrical systems and components.
- **Electronics Technician**: Repairing and maintaining electronic devices.

## 3. Metalwork & Manufacturing
- **Welder**: Joining metal parts using various welding techniques.
- **Machinist**: Operating precision tools to create metal parts.
- **Industrial Designer**: Designing products for manufacturing.

## 4. Automotive & Mechanical
- **Automotive Technician**: Repairing and maintaining vehicles.
- **Mechanical Engineer**: Designing and building mechanical systems.

## Why Choose Industrial Arts?
- **High Demand**: Skilled trades are always in demand.
- **Hands-on Work**: Perfect for those who enjoy creating and fixing things.
- **Entrepreneurship**: Many skilled tradespeople start their own successful businesses.
    `
  },
  {
    id: 'road-signs',
    title: 'Road Signs & Traffic Rules',
    category: 'Industrial Arts',
    icon: 'Signpost',
    content: `
# Road Signs & Traffic Rules
Understanding road signs is a vital part of Industrial Arts, especially in civil technology and transportation modules. Road signs communicate important information to ensure safety on the road.

## 1. Regulatory Signs
These signs inform road users of traffic laws and regulations.
- **Stop Sign**: Octagonal shape, red background. Requires a complete stop.
- **Yield Sign**: Triangular shape, white background with red border. Indicates you must give way.
- **No Entry**: Circular red sign with a white horizontal bar.

## 2. Warning Signs
These signs alert drivers to potential hazards or changes in road conditions.
- **Slippery Road**: Yellow diamond with a car and wavy lines.
- **Pedestrian Crossing**: Yellow diamond with a person walking.
- **Sharp Curve**: Indicates a sudden turn in the road ahead.

## 3. Informational Signs
These signs provide guidance and information about distances, destinations, and services.
- **Hospital**: Blue square with a white 'H'.
- **Gas Station**: Blue square with a fuel pump icon.
- **Distance Markers**: Green signs showing mileage to the next city.

## 4. Pavement Markings
- **Solid White Line**: Discourages lane changing.
- **Broken White Line**: Permits lane changing when safe.
- **Double Yellow Line**: Strictly prohibits overtaking.

## Safety Importance
Adhering to road signs prevents accidents, ensures smooth traffic flow, and protects both drivers and pedestrians.
    `
  }
];

export const REVIEW_MATERIALS: ReviewMaterial[] = [
  {
    id: 'mat_gen',
    title: 'Industrial Arts Comprehensive Guide',
    specialization: 'General',
    description: 'A complete overview of Industrial Arts branches, safety protocols, and career opportunities.',
    link: '#',
    icon: 'Briefcase'
  },
  {
    id: 'mat_carp',
    title: 'Carpentry Tools & Techniques',
    specialization: 'Carpentry',
    description: 'Detailed reference for woodworking tools, wood joints, and furniture construction methods.',
    link: '#',
    icon: 'Hammer'
  },
  {
    id: 'mat_road',
    title: 'Road Signs & Traffic Safety Manual',
    specialization: 'Road Signs',
    description: 'Essential guide to regulatory, warning, and informational signs for road safety mastery.',
    link: '#',
    icon: 'Signpost'
  },
  {
    id: 'mat_elec',
    title: 'Electrical Wiring & Safety Standards',
    specialization: 'Electricity',
    description: 'Fundamentals of electrical circuits, Ohm\'s Law, and residential wiring safety standards.',
    link: '#',
    icon: 'Zap'
  },
  {
    id: 'mat_metal',
    title: 'Metalworking & Welding Reference',
    specialization: 'Metalwork',
    description: 'Guide to ferrous and non-ferrous metals, welding processes (SMAW, GMAW), and safety.',
    link: '#',
    icon: 'Wrench'
  }
];

export const LECTURES: Lecture[] = [
  {
    id: 'lec1',
    title: 'Introduction to Industrial Arts',
    instructor: 'Mr. Ricardo Santos',
    duration: '15:20',
    thumbnail: 'https://picsum.photos/seed/industrial/400/225',
    description: 'An overview of the different branches of Industrial Arts and their importance in modern technology.',
    category: 'General'
  },
  {
    id: 'lec2',
    title: 'Fundamentals of Carpentry',
    instructor: 'Mr. Ricardo Santos',
    duration: '18:45',
    thumbnail: 'https://picsum.photos/seed/carpentry-lec/400/225',
    description: 'Learn the basic techniques, tools, and safety measures in woodworking and carpentry.',
    category: 'Carpentry'
  },
  {
    id: 'lec3',
    title: 'Understanding Road Signs',
    instructor: 'Ms. Elena Cruz',
    duration: '12:30',
    thumbnail: 'https://picsum.photos/seed/roadsigns-lec/400/225',
    description: 'A comprehensive guide to regulatory, warning, and informational road signs for safety.',
    category: 'Road Signs'
  }
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 'q1',
    category: 'Carpentry',
    text: 'Which tool is used for testing the squareness of a corner?',
    options: ['Pull-push rule', 'Steel square', 'Zigzag rule', 'Chalk line'],
    correctAnswer: 1,
    explanation: 'A steel square (or try square) is used to check if a corner is exactly 90 degrees.'
  },
  {
    id: 'q2',
    category: 'Electricity',
    text: "What does Ohm's Law state?",
    options: ['V = I + R', 'V = I / R', 'V = I * R', 'I = V * R'],
    correctAnswer: 2,
    explanation: "Ohm's Law states that Voltage (V) equals Current (I) multiplied by Resistance (R)."
  },
  {
    id: 'q3',
    category: 'Metalwork',
    text: 'Which of the following is a ferrous metal?',
    options: ['Aluminum', 'Copper', 'Steel', 'Brass'],
    correctAnswer: 2,
    explanation: 'Steel is a ferrous metal because it contains iron.'
  },
  {
    id: 'q4',
    category: 'Carpentry',
    text: 'Which saw is best for cutting across the grain of wood?',
    options: ['Rip saw', 'Crosscut saw', 'Coping saw', 'Back saw'],
    correctAnswer: 1,
    explanation: 'A crosscut saw is specifically designed to cut across the wood grain.'
  },
  {
    id: 'q5',
    category: 'Electricity',
    text: 'What tool is used to remove the insulation from electrical wires?',
    options: ['Side cutting pliers', 'Wire stripper', 'Long nose pliers', 'Utility knife'],
    correctAnswer: 1,
    explanation: 'A wire stripper is the proper tool for removing insulation without damaging the conductor.'
  },
  {
    id: 'q6',
    category: 'Road Signs',
    text: 'What is the shape and color of a standard STOP sign?',
    options: ['Circular and Yellow', 'Octagonal and Red', 'Triangular and White', 'Square and Blue'],
    correctAnswer: 1,
    explanation: 'A standard STOP sign is octagonal in shape with a red background and white text.'
  },
  {
    id: 'q7',
    category: 'Road Signs',
    text: 'Which pavement marking strictly prohibits overtaking?',
    options: ['Broken white line', 'Solid white line', 'Double yellow line', 'Single yellow line'],
    correctAnswer: 2,
    explanation: 'A double yellow line indicates that overtaking is strictly prohibited in both directions.'
  }
];
