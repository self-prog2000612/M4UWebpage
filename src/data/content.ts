/** Static page copy, kept out of the components so it can later come from an API or CMS. */

export const HERO_PHRASES = [
  '1:1 Live DSA Coaching',
  'Why This Data Structure?',
  'Why This Algorithm?',
  'LeetCode Coding Practice',
  'Understand the Problem. Master the Solution.',
] as const

export const APPROACH_STEPS = [
  { number: '01', title: 'BRUTE FORCE', copy: 'Start with the direct idea' },
  { number: '02', title: 'BETTER', copy: 'Remove repeated work' },
  { number: '03', title: 'OPTIMAL', copy: 'Balance time and space' },
] as const

export const HERO_FACTS = [
  { title: 'Live on video', copy: 'Not recorded lectures' },
  { title: 'Just you and me', copy: 'Every class is 1:1' },
  { title: 'Your time zone', copy: 'US, UK and beyond' },
] as const

export const CREDENTIALS = [
  { title: 'Founder & Lead Educator', copy: 'MENTOR4U · Amit Kumar Mohanty' },
  { title: 'Top 10 Educator', copy: 'Unacademy, GATE CS & IT (previously)' },
  { title: '100+ mentored', copy: 'Students and working professionals' },
] as const

export const QUESTIONS = [
  { n: '01', title: 'What is the problem really asking?', copy: 'Restate it, list the constraints, and spot the pattern hiding underneath.', example: 'n ≤ 10⁵ → O(n²) is too slow' },
  { n: '02', title: 'Which data structure — and why not the others?', copy: 'Several could work. We compare them and pick the one that makes the slow part fast.', example: 'hash map vs sorting vs nested loops' },
  { n: '03', title: 'Which algorithm, and where does it apply?', copy: 'Brute force first, then the idea that removes repeated work.', example: 'brute → better → optimal' },
  { n: '04', title: 'What will it cost in time and space?', copy: 'Build the intuition to estimate complexity before you write the code.', example: 'O(n) time vs O(n) extra space' },
] as const

export const AUDIENCES = [
  { kicker: 'FROM SCRATCH', title: 'University students & graduates', copy: 'Build DSA from the ground up, with a roadmap and steady support.' },
  { kicker: 'INTERVIEWS', title: 'Coding interview candidates', copy: 'Targeted practice for online assessments and technical rounds.' },
  { kicker: 'CAREER', title: 'Working professionals in the US & UK', copy: 'Sharpen problem-solving around a full-time job.' },
  { kicker: 'PARENTS', title: 'Parents choosing a coach', copy: 'One clear point of contact, and progress you can ask about anytime.' },
] as const

export const VS_COURSE = [
  'Same pace for everyone',
  'Questions wait for a forum reply',
  'You watch the optimal answer',
  'No one checks how you think',
] as const

export const VS_COACH = [
  'A plan built around your level',
  'Doubts answered the moment they appear',
  'You build the solution yourself, step by step',
  'Feedback on how you explain your approach',
] as const

/** Bar heights (px) and which bar is highlighted, for the three topic previews. */
export const TOPIC_PREVIEWS = [
  { title: 'Recursion & backtracking', copy: 'Call trees drawn level by level', bars: [{ h: 14 }, { h: 26, on: true }, { h: 38 }, { h: 26 }] },
  { title: 'Trees & graphs', copy: 'Traversals traced node by node', bars: [{ h: 40, on: true }, { h: 28 }, { h: 28 }, { h: 16 }] },
  { title: 'Sorting & searching', copy: 'Comparisons counted, not guessed', bars: [{ h: 12 }, { h: 22 }, { h: 32, on: true }, { h: 40 }] },
] as const

export const TRACKS = [
  {
    kicker: 'TRACK 1 · FROM SCRATCH',
    title: 'A roadmap shaped around your time and goals',
    copy: 'Start with the fundamentals and build toward arrays, linked lists, trees, graphs and dynamic programming at a pace that fits your schedule. Our first-principles approach helps you understand why solutions work, compare alternatives, and reason about time and space before coding.',
  },
  {
    kicker: 'TRACK 2 · INTERVIEW-FOCUSED',
    title: 'Targeted, company-wise preparation',
    copy: 'A gap check, then the question patterns your target companies use, and timed mock interviews.',
  },
] as const

export const COACHING_FACTS = [
  { title: 'Live, one-on-one', copy: 'Shared screen and code editor' },
  { title: 'C++, Java or Python', copy: 'Whichever you use' },
  { title: 'US & UK hours', copy: 'Evenings and weekends' },
  { title: 'Parents informed', copy: 'Progress discussed on request' },
] as const

/**
 * NOTE: these are still the design's placeholder reviews. Replace with real,
 * permissioned testimonials before release.
 */
export const REVIEWS = [
  { tag: '[Student · Masters, UK]', quote: '[Placeholder — a genuine review in the student’s own words.]', who: '[Name] · [University]' },
  { tag: '[Working professional · US]', quote: '[Placeholder — how their problem-solving changed.]', who: '[Name] · [Role]' },
  { tag: '[Parent]', quote: '[Placeholder — a parent’s message, shared with permission.]', who: '[Parent] · [City]' },
  { tag: '[Graduate]', quote: '[Placeholder — their learning journey in one or two lines.]', who: '[Name] · [Context]' },
  { tag: '[Video review]', quote: '[Placeholder — a 30-second video testimonial, when available.]', who: '[Name] · [Context]' },
  { tag: '[Student · beginner]', quote: '[Placeholder — what clicked for them first.]', who: '[Name] · [College]' },
] as const

export const FAQS = [
  { q: 'How do I enquire about coaching?', a: 'Message me on WhatsApp. I reply personally, we discuss your level and goals, and agree a class time.' },
  { q: 'Can a parent message on a student’s behalf?', a: 'Yes. Parents are welcome to get in touch first and stay informed about progress.' },
  { q: 'Are the classes live?', a: 'Yes. Every class is live and one-on-one, with a shared screen and code editor.' },
  { q: 'I’m starting from zero. Is that okay?', a: 'Yes. Track 1 starts with the fundamentals, then builds a personalized roadmap around your goals, availability, and pace.' },
  { q: 'I work full-time in the US or UK. Will timings work?', a: 'Sessions are arranged in your time zone, including evenings and weekends.' },
] as const
