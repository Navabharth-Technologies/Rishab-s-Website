import manualTherapyImg from "../assets/manual-therapy.jpg";

export type ServiceCategory =
  | "All"
  | "Manual & Hands-On"
  | "Electro & Modality Tech"
  | "Specialized Rehab";

export interface ClinicService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "All">;
  tagline: string;
  description: string;
  benefits: string[];
  suitableFor: string;
  highlight?: string;
  image?: string;
}

export const CLINIC_INFO = {
  name: "Rishab Physiotherapy & Rehabilitation",
  shortName: "RISHAB",
  doctorName: "Dr. Vinod Kumar Sirvi M (PT)",
  credentials: ["BPT", "MPT", "CSDN", "OFTT", "IASTM"],
  address: "Tank Bund Road, Indira Nagar, Ittige Gudu, Mysuru, Karnataka",
  city: "Mysuru",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=RISHAB+PHYSIOTHERAPY+%26+REHABILITATION,+Tank+Bund+Road,+Indira+Nagar,+Ittige+Gudu,+Mysuru,+Karnataka",
  timings: [
    { days: "Mon – Sat", hours: "9:00 AM – 1:30 PM & 4:00 PM – 8:30 PM" },
    { days: "Sunday", hours: "By Prior Appointment" },
  ],
};

export const SERVICES: ClinicService[] = [
  {
    id: "manual-therapy",
    name: "Manual Therapy",
    category: "Manual & Hands-On",
    tagline:
      "Hands-on treatment techniques designed to relieve pain, improve joint mobility, and restore natural movement.",
    description:
      "A specialised physiotherapy approach using skilled joint mobilisation, soft tissue manipulation, and controlled movements to address pain and movement restrictions.",
    benefits: [
      "Reduces muscle tension and joint stiffness",
      "Improves flexibility and joint mobility",
      "Helps manage neck, back and shoulder pain",
    ],
    suitableFor:
      "Joint stiffness, muscle tightness, back/neck pain, and sports injuries.",
    image: manualTherapyImg,
  },
  {
    id: "dry-needling",
    name: "Dry Needling",
    category: "Manual & Hands-On",
    tagline:
      "A targeted technique using fine, sterile needles to release muscle trigger points and improve comfort.",
    description:
      "Involves inserting thin, sterile, single-use needles into muscular trigger points to reduce sensitivity, release tight bands, and restore muscle function.",
    benefits: [
      "Relieves muscular trigger-point pain",
      "Reduces muscle tightness and tension",
      "Improves flexibility and movement",
    ],
    suitableFor:
      "Muscle knots, myofascial pain, neck/shoulder tightness, and sports injuries.",
    image: `${import.meta.env.BASE_URL}services/dry-needling.jpg`,
  },
  {
    id: "cupping",
    name: "Cupping Therapy",
    category: "Manual & Hands-On",
    tagline:
      "Controlled suction on the skin to address muscular tightness and support pain management.",
    description:
      "Uses specialised cups with gentle stationary or moving suction to lift superficial tissues and relieve muscular discomfort as part of musculoskeletal rehab.",
    benefits: [
      "Helps relieve muscular tightness",
      "Supports relaxation of soft tissues",
      "Improves comfort during rehabilitation",
    ],
    suitableFor:
      "Muscle tightness, back discomfort, and shoulder stiffness.",
    image: `${import.meta.env.BASE_URL}services/cupping.jpg`,
  },
  {
    id: "taping",
    name: "Kinesio & Rigid Taping",
    category: "Manual & Hands-On",
    tagline:
      "Therapeutic taping providing external support, movement awareness, and joint stability.",
    description:
      "Applies elastic or rigid adhesive tapes to support joints, improve proprioception, and guide controlled movement during daily activities and sports.",
    benefits: [
      "Provides external support to muscles and joints",
      "Improves body and movement awareness",
      "Complements sports injury rehabilitation",
    ],
    suitableFor:
      "Athletes, active individuals, muscle strains, and joint injuries.",
    image: `${import.meta.env.BASE_URL}services/taping.jpg`,
  },
  {
    id: "laser-therapy",
    name: "Laser Therapy",
    category: "Electro & Modality Tech",
    tagline:
      "Non-invasive controlled light energy to manage pain and support tissue recovery.",
    description:
      "Photobiomodulation therapy delivering therapeutic light wavelengths to targeted tissues to help manage localised discomfort and soft tissue injuries.",
    benefits: [
      "Helps reduce pain and inflammation",
      "Supports tissue-recovery processes",
      "Non-invasive treatment option",
    ],
    suitableFor:
      "Muscle injuries, joint discomfort, tendon conditions, and soft tissue pain.",
    image: `${import.meta.env.BASE_URL}services/laser-therapy.jpg`,
  },
  {
    id: "shortwave-diathermy",
    name: "Shortwave Diathermy",
    category: "Electro & Modality Tech",
    tagline:
      "High-frequency electromagnetic heat therapy to warm tissues and ease stiffness.",
    description:
      "An electrotherapy modality producing controlled therapeutic heating in selected tissues to relax tight muscles and prepare joints for mobility exercises.",
    benefits: [
      "Relieves chronic muscle stiffness",
      "Improves local tissue circulation",
      "Relaxes tight muscles before exercise",
    ],
    suitableFor:
      "Chronic muscular tightness, joint stiffness, and musculoskeletal discomfort.",
    image: `${import.meta.env.BASE_URL}services/shortwave-diathermy.jpg`,
  },
  {
    id: "paraffin-wax",
    name: "Paraffin Wax Therapy",
    category: "Electro & Modality Tech",
    tagline:
      "Soothing warm paraffin wax bath for hands, feet, and small joints.",
    description:
      "Superficial heat treatment applying warm paraffin wax to relax surrounding soft tissues and make gentle stretching and joint-mobility exercises comfortable.",
    benefits: [
      "Relieves hand and finger joint stiffness",
      "Provides soothing warmth to tight tissues",
      "Improves flexibility before exercise",
    ],
    suitableFor:
      "Hand stiffness, arthritis-related symptoms, and finger-joint discomfort.",
    image: `${import.meta.env.BASE_URL}services/paraffin-wax.jpg`,
  },
  {
    id: "shockwave-therapy",
    name: "Shockwave Therapy",
    category: "Electro & Modality Tech",
    tagline:
      "Non-invasive acoustic pressure waves for persistent tendon and soft tissue conditions.",
    description:
      "Extracorporeal Shockwave Therapy (ESWT) delivers acoustic pulses to stimulate local tissue responses and support recovery in stubborn tendon conditions.",
    benefits: [
      "Manages chronic tendon conditions",
      "Reduces persistent localised pain",
      "Non-surgical option paired with strengthening",
    ],
    suitableFor:
      "Plantar fasciitis, Achilles tendinopathy, tennis elbow, and shoulder tendons.",
    image: `${import.meta.env.BASE_URL}services/shockwave-therapy.jpg`,
  },
  {
    id: "traction-therapy",
    name: "Traction Therapy",
    category: "Electro & Modality Tech",
    tagline:
      "Controlled spinal stretching forces to manage neck and lower-back discomfort.",
    description:
      "Applies individualised cervical or lumbar traction using manual techniques or specialised equipment to relieve spinal pressure and movement restrictions.",
    benefits: [
      "Relieves symptoms of selected spinal conditions",
      "Manages neck and lower-back discomfort",
      "Supports mobility-focused rehabilitation",
    ],
    suitableFor:
      "Cervical or lumbar conditions, radiating pain, and spinal stiffness.",
    image: `${import.meta.env.BASE_URL}services/traction-therapy.jpg`,
  },
  {
    id: "cryotherapy",
    name: "Cryotherapy",
    category: "Electro & Modality Tech",
    tagline:
      "Controlled cold-based treatment to manage pain, swelling, and acute discomfort.",
    description:
      "Uses ice packs, cold compresses, or controlled cooling techniques to reduce pain sensation and manage short-term swelling after injuries or activity.",
    benefits: [
      "Reduces acute pain sensation",
      "Supports short-term swelling management",
      "Aids acute injury care and recovery",
    ],
    suitableFor:
      "Sports injuries, acute muscle strains, joint sprains, and localised swelling.",
    image: `${import.meta.env.BASE_URL}services/cryotherapy.jpg`,
  },
  {
    id: "post-surgery-rehab",
    name: "Post Surgery Rehabilitation",
    category: "Specialized Rehab",
    tagline:
      "Structured rehabilitation after surgery to restore strength, mobility, and independence.",
    description:
      "A planned physiotherapy programme customised to your surgery type and healing progress to restore joint range, rebuild strength, and resume daily activities.",
    benefits: [
      "Restores joint mobility and flexibility",
      "Rebuilds muscle strength and endurance",
      "Supports safe return to everyday life",
    ],
    suitableFor:
      "Knee/hip replacement, ligament reconstruction, fracture fixation, and spine surgery.",
    image: `${import.meta.env.BASE_URL}services/post-surgery-rehab.jpg`,
  },
  {
    id: "sports-injury",
    name: "Sports Injury Management",
    category: "Specialized Rehab",
    tagline:
      "Specialised injury assessment and rehabilitation for athletes and active individuals.",
    description:
      "Combines condition-specific physiotherapy, mobility drills, movement correction, and sport-specific conditioning for a safe return to peak performance.",
    benefits: [
      "Manages sports muscle and joint injuries",
      "Restores strength, flexibility, and agility",
      "Reduces risk of recurring injuries",
    ],
    suitableFor:
      "Athletes, runners, gym enthusiasts, ligament injuries, and overuse strains.",
    image: `${import.meta.env.BASE_URL}services/sports-injury.jpg`,
  },
  {
    id: "neurological-rehab",
    name: "Neurological Rehabilitation",
    category: "Specialized Rehab",
    tagline:
      "Focused rehabilitation to improve movement, coordination, and independence.",
    description:
      "Tailored physiotherapy for nervous system conditions, focusing on motor control, balance, posture, and repetitive functional mobility training.",
    benefits: [
      "Improves balance and coordination",
      "Supports walking and mobility training",
      "Encourages greater daily independence",
    ],
    suitableFor:
      "Stroke recovery, Parkinson's disease, spinal cord injuries, and MS.",
    image: `${import.meta.env.BASE_URL}services/neurological-rehab.jpg`,
  },
  {
    id: "womens-health",
    name: "Women's Health Physiotherapy",
    category: "Specialized Rehab",
    tagline:
      "Dedicated care for pelvic floor function, pregnancy discomfort, and postnatal recovery.",
    description:
      "Respectful, private physiotherapy including pelvic floor assessment, posture correction, breathing techniques, and personalised core strengthening.",
    benefits: [
      "Supports pelvic floor strength and control",
      "Manages pregnancy-related discomfort",
      "Guides safe postnatal physical recovery",
    ],
    suitableFor:
      "Pregnancy back pain, postnatal weakness, and pelvic floor dysfunction.",
    image: `${import.meta.env.BASE_URL}services/womens-health.jpg`,
  },
  {
    id: "post-operative-rehab",
    name: "Post-Operative Rehabilitation",
    category: "Specialized Rehab",
    tagline:
      "Progressive recovery programme following an operation to rebuild strength safely.",
    description:
      "Follows surgical precautions to address post-operative stiffness, weakness, and reduced mobility, guiding a gradual return to normal routines.",
    benefits: [
      "Improves flexibility and joint mobility",
      "Restores post-surgical muscle strength",
      "Encourages gradual return to daily tasks",
    ],
    suitableFor:
      "Orthopaedic, joint, ligament, and soft tissue surgical procedures.",
    image: `${import.meta.env.BASE_URL}services/post-operative-rehab.png`,
  },
  {
    id: "geriatric-physiotherapy",
    name: "Geriatric Physiotherapy",
    category: "Specialized Rehab",
    tagline:
      "Age-focused physiotherapy to maintain mobility, strength, and everyday independence.",
    description:
      "Safe, individually designed exercises for older adults to improve coordination, strengthen muscles, manage arthritis, and reduce fall risk.",
    benefits: [
      "Improves strength and flexibility",
      "Maintains balance and reduces fall risk",
      "Supports walking and daily independence",
    ],
    suitableFor:
      "Older adults with joint stiffness, arthritis, weakness, or balance issues.",
    image: `${import.meta.env.BASE_URL}services/geriatric-physiotherapy.jpg`,
  },
  {
    id: "gait-balance",
    name: "Gait & Balance Training",
    category: "Specialized Rehab",
    tagline:
      "Targeted movement and stability training for confident walking and posture.",
    description:
      "Focuses on walking patterns, weight-shifting, proprioceptive balance challenges, and coordination drills to build standing and walking confidence.",
    benefits: [
      "Improves walking patterns and coordination",
      "Enhances body stability and posture",
      "Supports fall-prevention strategies",
    ],
    suitableFor:
      "Walking difficulties, balance issues, and post-surgical mobility limits.",
    image: `${import.meta.env.BASE_URL}services/gait-balance.jpg`,
  },
  {
    id: "cardiac-rehab",
    name: "Cardiac Rehabilitation",
    category: "Specialized Rehab",
    tagline:
      "Medically guided rehabilitation to improve endurance and cardiovascular recovery.",
    description:
      "Structured, supervised exercise training, breathing work, and lifestyle education tailored to medical clearance and cardiovascular health.",
    benefits: [
      "Improves exercise tolerance and stamina",
      "Rebuilds physical strength safely",
      "Promotes long-term heart health",
    ],
    suitableFor:
      "Medically cleared individuals post-heart attack, angioplasty, or cardiac surgery.",
    image: `${import.meta.env.BASE_URL}services/cardiac-rehab.jpg`,
  },
];
