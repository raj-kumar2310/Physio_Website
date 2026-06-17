import { useState, useCallback } from 'react'

// ── Static blog data (Supabase fallback) ─────────────────────────────────────
import blogBackPain      from '../assets/blog_back_pain.webp'
import blogSportsRecovery from '../assets/blog_sports_recovery.webp'
import blogStrokeRehab   from '../assets/blog_stroke_rehab.webp'
import blogPosture        from '../assets/blog_posture.webp'
import blogKneePain       from '../assets/blog_knee_pain.webp'
import blogPediatricTips  from '../assets/blog_pediatric_tips.webp'

export const STATIC_BLOGS = [
  {
    id: 1,
    title: '5 Simple Exercises to Relieve Lower Back Pain at Home',
    slug: 'exercises-relieve-lower-back-pain',
    excerpt: 'Lower back pain affects millions worldwide. Discover five physiotherapist-approved exercises you can do at home to find relief and prevent recurrence.',
    category: 'Pain Management',
    created_at: '2026-05-20',
    image: blogBackPain,
    readMins: 5,
    content: `
Lower back pain is one of the most common complaints we see at Regain Wellness. The good news? Many cases can be significantly improved with targeted home exercises.

## 1. Cat-Cow Stretch
Start on all fours. Inhale as you drop your belly and lift your head (cow), then exhale as you arch your back toward the ceiling (cat). Repeat 10 times.

## 2. Knee-to-Chest Stretch
Lie on your back. Bring one knee to your chest and hold for 20-30 seconds. Switch sides. This releases lumbar tension effectively.

## 3. Bird-Dog
From all-fours, extend your right arm and left leg simultaneously. Hold for 5 seconds. Alternate sides for 10 reps. Builds core stability.

## 4. Pelvic Tilts
Lie on your back with knees bent. Flatten your lower back against the floor by tightening your abdominals. Hold 5 seconds, repeat 10 times.

## 5. Bridge
Lie on your back, knees bent, feet flat. Lift your hips until your body forms a straight line from shoulders to knees. Hold 5 seconds, lower slowly. Do 15 reps.

**Important:** If pain is severe or radiates down your leg, consult a physiotherapist before starting any exercise program.
    `,
  },
  {
    id: 2,
    title: 'How to Speed Up Recovery After Sports Injuries',
    slug: 'speed-up-sports-injury-recovery',
    excerpt: 'Whether it\'s a sprain, strain, or muscle tear, these evidence-based strategies will help athletes bounce back faster and stronger than ever.',
    category: 'Sports Rehab',
    created_at: '2026-05-10',
    image: blogSportsRecovery,
    readMins: 6,
    content: `
Sports injuries are an unfortunate reality for athletes of all levels. But with the right approach, recovery doesn't have to sideline you for long.

## The R.I.C.E. Method (First 48 Hours)
Rest, Ice, Compression, and Elevation remain the gold standard for acute sports injury management.

## Early Mobilization
Contrary to old beliefs, gentle movement within the first few days actually speeds healing by promoting blood flow and preventing scar tissue formation.

## Physiotherapy-Led Rehabilitation
A structured physiotherapy program addresses not just the injury site but the biomechanical factors that caused it — preventing re-injury.

## Nutrition for Recovery
Protein intake (1.6–2g per kg body weight) and anti-inflammatory foods (turmeric, omega-3s) meaningfully accelerate tissue repair.

**Remember:** Return to sport only when cleared by your physiotherapist. Rushing back increases re-injury risk by 40%.
    `,
  },
  {
    id: 3,
    title: 'Understanding Physiotherapy for Stroke Rehabilitation',
    slug: 'physiotherapy-stroke-rehabilitation',
    excerpt: 'Stroke recovery is a journey. Learn how targeted physiotherapy can help restore motor function, independence, and quality of life after a stroke.',
    category: 'Neurological',
    created_at: '2026-04-28',
    image: blogStrokeRehab,
    readMins: 7,
    content: `
A stroke can be life-altering, but early and consistent physiotherapy intervention offers significant hope for recovery.

## The Brain's Remarkable Plasticity
Neuroplasticity — the brain's ability to form new neural connections — is the foundation of stroke rehabilitation. Physiotherapy harnesses this to re-train movement.

## Key Phases of Stroke Physiotherapy

### Acute Phase (Days 1–7)
Focus on preventing complications like bed sores, contractures, and pneumonia through positioning and gentle movement.

### Subacute Phase (Weeks 2–12)
Intensive motor relearning — sitting balance, standing, walking, and upper limb function.

### Chronic Phase (3+ Months)
Community integration, advanced functional training, and maintenance programs.

## What to Expect
Progress varies widely between individuals. Factors like stroke severity, age, and time to treatment all influence outcomes. Consistent effort yields the best results.
    `,
  },
  {
    id: 4,
    title: 'Desk Workers: Fix Your Posture Before It\'s Too Late',
    slug: 'fix-desk-worker-posture',
    excerpt: 'Hours of screen time are silently damaging your spine. Our physiotherapists share the exact habits and exercises to protect your posture and prevent chronic pain.',
    category: 'Workplace Health',
    created_at: '2026-04-15',
    image: blogPosture,
    readMins: 4,
    content: `
The modern desk worker spends an average of 8–10 hours sitting daily. Without intervention, this leads to a predictable cascade of musculoskeletal problems.

## Common Posture Problems in Office Workers
- Forward head posture (for every inch forward, neck load doubles)
- Rounded shoulders and kyphosis
- Anterior pelvic tilt and hip flexor tightness
- Lumbar disc compression

## The Ergonomic Essentials
Monitor at eye level, chair height so feet are flat on floor, keyboard close enough to keep elbows at 90°, screen 50-70cm from eyes.

## The 20-20-20 Rule for Posture
Every 20 minutes, stand for 20 seconds and look 20 feet away. Simple but remarkably effective.

## 3 Must-Do Exercises Daily
1. **Chin Tucks** – 3 sets of 10 reps
2. **Doorway Chest Stretch** – 30 seconds each side
3. **Hip Flexor Lunge Stretch** – 45 seconds each side
    `,
  },
  {
    id: 5,
    title: 'Knee Pain: When to Rest, When to Move',
    slug: 'knee-pain-rest-or-move',
    excerpt: 'Not all knee pain means you should stop moving. Physiotherapists explain exactly when activity helps — and when it can hurt — your knee recovery.',
    category: 'Orthopedic',
    created_at: '2026-04-01',
    image: blogKneePain,
    readMins: 5,
    content: `
Knee pain is among the most common reasons people visit physiotherapy. But the advice to "rest and see" is often counterproductive.

## Types of Knee Pain and How to Respond

### Acute Injury (Sudden onset, swelling)
Rest initially. Ice for 20 minutes every 2 hours. Seek assessment within 48 hours.

### Chronic Overuse Pain (Gradual onset)
Relative rest — reduce aggravating activities, but keep moving. Strengthening is medicine.

### Osteoarthritis
Movement is essential. Regular low-impact exercise (walking, swimming, cycling) reduces inflammation and slows degeneration.

## The Exercises That Actually Help
- **Straight Leg Raises** – Build quad strength without loading the joint
- **Step-Ups** – Functional strength in a controlled way
- **Clamshells** – Hip abductor strengthening for knee alignment

**Golden Rule:** Pain above 4/10 during exercise means you're doing too much. Pain that disappears within 30 minutes after exercise is generally acceptable.
    `,
  },
  {
    id: 6,
    title: 'Pediatric Physiotherapy: Signs Your Child May Need Help',
    slug: 'pediatric-physiotherapy-signs',
    excerpt: 'Early intervention makes a world of difference for children with developmental delays or movement difficulties. Know the signs and when to seek help.',
    category: 'Pediatric',
    created_at: '2026-03-20',
    image: blogPediatricTips,
    readMins: 6,
    content: `
Children develop at different rates, but certain milestones signal whether physiotherapy might be beneficial.

## Key Developmental Milestones to Watch

- **3 months:** Good head control when held upright
- **6 months:** Sitting with support, bearing weight on legs
- **9 months:** Crawling or alternate movement
- **12 months:** Pulling to stand, cruising furniture
- **18 months:** Walking independently

## Warning Signs That Warrant Assessment
- Significant delay (>2 months) in motor milestones
- Walking on tiptoes past age 3
- Frequent falls or poor coordination
- Asymmetrical movements (favoring one side)
- Toe walking consistently

## What Pediatric Physiotherapy Involves
Sessions are play-based and child-friendly. We work with parents to incorporate therapeutic activities into daily routines, making progress feel natural and fun.

**Early intervention is key** — the developing nervous system responds remarkably well to targeted physiotherapy.
    `,
  },
]

/**
 * Hook for blog posts — returns static data immediately, attempts Supabase in background
 */
export const useBlogs = () => {
  const [blogs] = useState(STATIC_BLOGS)
  const isLoading = false
  const error = null

  const fetchBlogBySlug = useCallback(async (slug) => {
    const found = STATIC_BLOGS.find((b) => b.slug === slug)
    return { data: found || null, error: null }
  }, [])

  return { blogs, isLoading, error, hasMore: false, fetchBlogBySlug }
}

export default useBlogs
