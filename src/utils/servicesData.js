import {
  FaBone, FaWalking, FaChild, FaWeight, FaTrophy, FaRunning,
  FaHeartbeat, FaBuilding, FaProcedures, FaUserMd, FaShieldAlt,
  FaBriefcaseMedical, FaHandHoldingMedical, FaStethoscope, FaUserShield,
  FaDumbbell
} from 'react-icons/fa';

export const SERVICES_CATEGORIES = [
  { id: 'pain', label: 'Pain Management', intro: 'Targeted pain relief programs designed to address various types of pain. From chronic conditions to acute injuries, our evidence-based approach helps you regain comfort and mobility.' },
  { id: 'sports', label: 'Sports Injuries', intro: 'Specialized rehabilitation for athletes of all levels. Our sports injury treatment programs are designed to get you back in the game faster and stronger.' },
  { id: 'recovery', label: 'Post-Surgery Recovery', intro: 'Expert post-operative rehabilitation following orthopedic surgeries. Our protocols ensure optimal healing, pain management, and functional restoration.' },
  { id: 'wellness', label: 'Wellness Programs', intro: 'Proactive wellness programs designed to prevent injuries, improve posture, enhance fitness, and optimize your overall health. Invest in long-term wellbeing.' }
];

export const SERVICES_DATA = [
  // --- PAIN MANAGEMENT ---
  {
    id: 'neck-pain',
    category: 'pain',
    title: 'Neck Pain Treatment',
    description: 'Relief from cervical pain caused by poor posture, whiplash, or strain.',
    icon: FaBriefcaseMedical,
    benefits: [
      'Posture correction',
      'Range of motion improvement',
      'Tension release'
    ],
    testimonial: {
      text: 'My neck pain is completely gone!',
      author: 'Priya M.'
    }
  },
  {
    id: 'back-pain',
    category: 'pain',
    title: 'Back Pain Treatment',
    description: 'Comprehensive treatment for lower back, mid-back, and lumbar pain.',
    icon: FaBone,
    benefits: [
      'Core strengthening',
      'Spinal alignment correction',
      'Pain reduction'
    ],
    testimonial: {
      text: 'Life-changing treatment!',
      author: 'Arun K.'
    }
  },
  {
    id: 'shoulder-pain',
    category: 'pain',
    title: 'Shoulder Pain Relief',
    description: 'Treatment for rotator cuff issues, frozen shoulder, and shoulder impingement.',
    icon: FaShieldAlt,
    benefits: [
      'Improved mobility',
      'Strength restoration',
      'Pain management'
    ],
    testimonial: {
      text: 'Can play tennis again!',
      author: 'Meera S.'
    }
  },
  {
    id: 'ankle-pain',
    category: 'pain',
    title: 'Ankle Pain Treatment',
    description: 'Rehabilitation for ankle sprains, strains, and chronic ankle pain.',
    icon: FaWalking,
    benefits: [
      'Ankle stability',
      'Balance improvement',
      'Sprain prevention'
    ],
    testimonial: {
      text: 'Walked pain-free!',
      author: 'Vikram R.'
    }
  },
  {
    id: 'hip-pain',
    category: 'pain',
    title: 'Hip Pain Management',
    description: 'Treatment for hip arthritis, bursitis, and hip flexor issues.',
    icon: FaProcedures,
    benefits: [
      'Hip mobility restoration',
      'Gait correction',
      'Inflammation reduction'
    ],
    testimonial: {
      text: 'Great results!',
      author: 'Anjali V.'
    }
  },
  {
    id: 'elbow-pain',
    category: 'pain',
    title: 'Elbow Pain Relief',
    description: 'Specialized care for tennis elbow, golfer\'s elbow, and arm pain.',
    icon: FaHandHoldingMedical,
    benefits: [
      'Tendon healing',
      'Grip strength improvement',
      'Injury prevention'
    ],
    testimonial: {
      text: 'Back to work without pain!',
      author: 'Suresh N.'
    }
  },

  // --- SPORTS INJURIES ---
  {
    id: 'acl-rehab',
    category: 'sports',
    title: 'ACL Injury Rehabilitation',
    description: 'Comprehensive ACL recovery program post-surgery or conservative management.',
    icon: FaRunning,
    benefits: [
      'Knee stability restoration',
      'Strength building',
      'Sport-specific training'
    ],
    testimonial: {
      text: 'Playing football again!',
      author: 'Rohan D.'
    }
  },
  {
    id: 'ankle-sprain',
    category: 'sports',
    title: 'Ankle Sprain Recovery',
    description: 'Treatment for acute and chronic ankle sprains with progressive rehabilitation.',
    icon: FaWalking,
    benefits: [
      'Swelling reduction',
      'Proprioception training',
      'Return to sport protocol'
    ],
    testimonial: {
      text: 'Quick recovery!',
      author: 'Sneha P.'
    }
  },
  {
    id: 'hamstring-strain',
    category: 'sports',
    title: 'Hamstring Injury Treatment',
    description: 'Specialized treatment for hamstring pulls, strains, and complete tears.',
    icon: FaRunning,
    benefits: [
      'Flexibility restoration',
      'Strength rebuilding',
      'Recurrence prevention'
    ],
    testimonial: {
      text: 'Back to athletics!',
      author: 'Arjun M.'
    }
  },
  {
    id: 'rotator-cuff-injury',
    category: 'sports',
    title: 'Rotator Cuff Rehabilitation',
    description: 'Treatment for rotator cuff tears and impingement syndrome.',
    icon: FaShieldAlt,
    benefits: [
      'Shoulder mobility',
      'Pain reduction',
      'Strength restoration'
    ],
    testimonial: {
      text: 'Throwing pain-free!',
      author: 'Kavya T.'
    }
  },
  {
    id: 'knee-ligament-injury',
    category: 'sports',
    title: 'Knee Ligament Recovery',
    description: 'Comprehensive knee rehabilitation for MCL, PCL, and LCL injuries.',
    icon: FaBone,
    benefits: [
      'Knee stability',
      'Strength training',
      'Functional return'
    ],
    testimonial: {
      text: 'Athletic performance restored!',
      author: 'Deepak S.'
    }
  },
  {
    id: 'muscle-injury',
    category: 'sports',
    title: 'Muscle Injury Management',
    description: 'Treatment for acute muscle strains and sprains across all body areas.',
    icon: FaDumbbell,
    benefits: [
      'Inflammation control',
      'Healing acceleration',
      'Strength recovery'
    ],
    testimonial: {
      text: 'Quick return to activity!',
      author: 'Nisha R.'
    }
  },

  // --- POST-SURGERY RECOVERY ---
  {
    id: 'knee-surgery-recovery',
    category: 'recovery',
    title: 'Post-Knee Surgery Rehabilitation',
    description: 'Recovery after ACL reconstruction, meniscus repair, or knee replacement.',
    icon: FaBriefcaseMedical,
    benefits: [
      'Progressive weight-bearing',
      'Range of motion restoration',
      'Gait normalization'
    ],
    testimonial: {
      text: 'Walking normally again!',
      author: 'Ramesh K.'
    }
  },
  {
    id: 'shoulder-surgery-recovery',
    category: 'recovery',
    title: 'Post-Shoulder Surgery Rehab',
    description: 'Guided recovery after rotator cuff repair, labral surgery, or stabilization.',
    icon: FaShieldAlt,
    benefits: [
      'Graduated strengthening',
      'Mobility restoration',
      'Scar tissue management'
    ],
    testimonial: {
      text: 'Full shoulder function restored!',
      author: 'Divya N.'
    }
  },
  {
    id: 'hip-surgery-recovery',
    category: 'recovery',
    title: 'Post-Hip Surgery Rehabilitation',
    description: 'Recovery after hip replacement, arthroscopy, or labral repair.',
    icon: FaProcedures,
    benefits: [
      'Precautions guidance',
      'Mobility progression',
      'Strength building'
    ],
    testimonial: {
      text: 'Pain-free hip!',
      author: 'Sanjay V.'
    }
  },
  {
    id: 'spine-surgery-recovery',
    category: 'recovery',
    title: 'Post-Spine Surgery Care',
    description: 'Rehabilitation following spinal surgeries with careful progression protocols.',
    icon: FaBone,
    benefits: [
      'Spinal stability',
      'Core strengthening',
      'Pain management'
    ],
    testimonial: {
      text: 'Back to normal life!',
      author: 'Rajiv P.'
    }
  },
  {
    id: 'ligament-repair-recovery',
    category: 'recovery',
    title: 'Ligament Repair Rehabilitation',
    description: 'Post-operative care following anterior cruciate, posterior cruciate, or collateral ligament repair.',
    icon: FaStethoscope,
    benefits: [
      'Healing acceleration',
      'Functional training',
      'Injury prevention'
    ],
    testimonial: {
      text: 'Confident and strong!',
      author: 'Priyanka M.'
    }
  },
  {
    id: 'fracture-rehab',
    category: 'recovery',
    title: 'Fracture Recovery',
    description: 'Rehabilitation after fracture healing to restore full function.',
    icon: FaBone,
    benefits: [
      'Immobilization to function',
      'Strength restoration',
      'Return to activity'
    ],
    testimonial: {
      text: 'Full recovery achieved!',
      author: 'Nikhil R.'
    }
  },

  // --- WELLNESS PROGRAMS ---
  {
    id: 'posture-correction',
    category: 'wellness',
    title: 'Posture Correction Program',
    description: 'Comprehensive program to improve posture, reduce pain, and enhance overall alignment.',
    icon: FaChild,
    benefits: [
      'Postural assessment',
      'Muscle balancing',
      'Ergonomic guidance'
    ],
    testimonial: {
      text: 'Standing taller and pain-free!',
      author: 'Neha S.'
    }
  },
  {
    id: 'weight-management',
    category: 'wellness',
    title: 'Weight Management & Fitness',
    description: 'Integrated program combining physiotherapy with fitness coaching for healthy weight management.',
    icon: FaWeight,
    benefits: [
      'Exercise programming',
      'Joint protection',
      'Sustainable fitness'
    ],
    testimonial: {
      text: 'Fit and healthy!',
      author: 'Akshay K.'
    }
  },
  {
    id: 'athletic-performance',
    category: 'wellness',
    title: 'Athletic Performance Enhancement',
    description: 'Training program for athletes to improve performance, prevent injuries, and optimize training.',
    icon: FaTrophy,
    benefits: [
      'Sport-specific training',
      'Strength development',
      'Injury prevention'
    ],
    testimonial: {
      text: 'Better performance!',
      author: 'Arjun T.'
    }
  },
  {
    id: 'flexibility-mobility',
    category: 'wellness',
    title: 'Flexibility & Mobility Training',
    description: 'Program to improve flexibility, joint mobility, and overall movement quality.',
    icon: FaRunning,
    benefits: [
      'Stretching programs',
      'Joint mobilization',
      'Movement quality'
    ],
    testimonial: {
      text: 'More flexible than ever!',
      author: 'Pooja V.'
    }
  },
  {
    id: 'chronic-disease-management',
    category: 'wellness',
    title: 'Chronic Condition Management',
    description: 'Support for chronic conditions like diabetes, hypertension with exercise and lifestyle guidance.',
    icon: FaHeartbeat,
    benefits: [
      'Disease-specific programs',
      'Lifestyle modification',
      'Quality of life improvement'
    ],
    testimonial: {
      text: 'Managing health better!',
      author: 'Manoj R.'
    }
  },
  {
    id: 'corporate-wellness',
    category: 'wellness',
    title: 'Corporate Wellness Programs',
    description: 'Customized wellness programs for organizations to improve employee health and productivity.',
    icon: FaBuilding,
    benefits: [
      'On-site assessments',
      'Wellness workshops',
      'Preventive health focus'
    ],
    testimonial: {
      text: 'Healthier workforce!',
      author: 'HR Manager'
    }
  }
];
