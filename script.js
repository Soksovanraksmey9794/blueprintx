/* =========================================================================
   BLUEPRINTX — VANILLA JAVASCRIPT INTERACTIVITY & BILINGUAL i18n
   Features: Theme toggle, EN/ខ្មែរ i18n, Mobile drawer, Proof filter &
             Lightbox modal, Lessons filter & Reader modal, Scroll-spy,
             IntersectionObserver reveals, Stat counters, Form validation
   ========================================================================= */

(() => {
  'use strict';

  const STORAGE_THEME = 'blueprintx_theme';
  const STORAGE_LANG = 'blueprintx_lang';
  const TELEGRAM_URL = 'https://t.me/sovandarasok';

  /* -----------------------------------------------------------------------
     1. Bilingual Translation Dictionary (English + Khmer)
     ----------------------------------------------------------------------- */
  const TRANSLATIONS = {
    en: {
      'nav.home': 'Home',
      'nav.proof': 'Proof & Results',
      'nav.lessons': 'Free Lessons',
      'nav.membership': 'Membership',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.join': 'Join Telegram',

      'hero.badge': 'Blueprintx Trading Hub • Led by Sok Sovandara',
      'hero.title': 'Master the Markets With <span class="text-gradient">Structure</span> &amp; Discipline.',
      'hero.subtitle': 'Risk management first, clear execution second, psychology always. Join a focused trading community built around real frameworks, daily market bias, and transparent proof.',
      'hero.ctaPrimary': 'Join Blueprintx Community',
      'hero.ctaSecondary': 'View Proof & Results',
      'hero.microNote': 'Direct mentorship access via Telegram (@sovandarasok) • Bilingual EN &amp; ខ្មែរ',
      'hero.videoLabel': 'Watch Overview',
      'hero.videoTitle': 'How the Blueprintx Execution Model Works',

      'stats.members': 'Active Community Members',
      'stats.funded': 'Funded Certificates',
      'stats.winRate': 'Avg. Tracked Win Rate*',
      'stats.yrsUnit': 'Yrs',
      'stats.experience': 'Live Market Experience',

      'method.kicker': 'THE BLUEPRINTX METHOD',
      'method.sub': 'A repeatable 6-step execution sequence built to eliminate guesswork.',
      'method.s1': 'HTF Bias',
      'method.s2': 'Structure',
      'method.s3': 'Liquidity',
      'method.s4': 'POI Entry',
      'method.s5': 'Risk Cap',
      'method.s6': 'Journal',

      'proof.tag': 'Proof & Track Record',
      'proof.title': 'Milestones, Payouts & Verified Proof',
      'proof.desc': 'Transparent logs of funded evaluations, payout withdrawals, and execution discipline. Click any row or certificate to inspect the full proof preview.',
      'proof.filterAll': 'All Records',
      'proof.filterPayout': 'Payouts',
      'proof.filterFunded': 'Funded',
      'proof.filterChallenge': 'Evaluations',
      'proof.sampleNote': '*Illustrative demo entries — swap with live verified statements',
      'proof.colDate': 'Date',
      'proof.colMilestone': 'Milestone / Account',
      'proof.colResult': 'Result / Payout',
      'proof.colStatus': 'Status',
      'proof.colProof': 'Proof',
      'proof.viewBtn': 'View',
      'proof.statusVerified': 'Verified Payout',
      'proof.statusFunded': 'Funded Account',
      'proof.statusPassed': 'Passed Phase',
      'proof.galleryTitle': 'Certificates & Execution Screenshots',
      'proof.galleryDesc': 'Click any certificate or chart card to open full-resolution lightbox view.',

      'lessons.tag': 'Free Education Hub',
      'lessons.title': 'Free Lessons & Market Ideas',
      'lessons.desc': 'Start building your foundation at zero cost. Explore core frameworks across market structure, risk sizing, psychology, and weekly outlook breakdowns.',
      'lessons.catAll': 'All',
      'lessons.catStructure': 'Market Structure',
      'lessons.catRisk': 'Risk Management',
      'lessons.catPsychology': 'Psychology',
      'lessons.catOutlook': 'Weekly Outlook',
      'lessons.readWatch': 'Read / Watch',
      'lessons.guideType': 'Structured Guide',
      'lessons.videoType': 'Video Breakdown',

      'membership.tag': 'Community & Mentorship',
      'membership.title': 'Choose Your Blueprint Path',
      'membership.desc': 'Whether you are learning the fundamentals or scaling into funded accounts, pick the level of structure and direct coaching that fits your goals.',
      'membership.popular': 'Most Popular',

      'membership.t1Label': 'Starter',
      'membership.t1Name': 'Free Community',
      'membership.t1Desc': 'Start learning with structured weekly bias and disciplined market discussions.',
      'membership.t1Price': 'Free',
      'membership.t1Period': 'Forever access',
      'membership.t1f1': 'Public Blueprintx Telegram channel',
      'membership.t1f2': 'Weekly macro & XAUUSD/FX bias',
      'membership.t1f3': 'Beginner market structure guides',
      'membership.t1f4': 'Risk calculator & checklist PDF',
      'membership.t1f5': 'Open Q&A community announcements',
      'membership.t1Cta': 'Join Free Telegram',

      'membership.t2Label': 'Complete System',
      'membership.t2Name': 'Pro Blueprint',
      'membership.t2Desc': 'Full step-by-step curriculum, daily high-probability setups, and private peer group.',
      'membership.t2Price': 'Contact',
      'membership.t2Period': 'Ask on Telegram for cohort rates',
      'membership.t2f1': 'Everything in Free Community',
      'membership.t2f2': 'Full structured Blueprintx video curriculum',
      'membership.t2f3': 'Daily HTF bias & London/NY session plans',
      'membership.t2f4': 'Private Pro group access & chart breakdowns',
      'membership.t2f5': 'Weekly live recap & trade journal reviews',
      'membership.t2f6': 'Funded account evaluation blueprint',
      'membership.t2Cta': 'Enroll via Telegram',

      'membership.t3Label': 'Private Coaching',
      'membership.t3Name': '1-on-1 Mentorship / VIP',
      'membership.t3Desc': 'Direct coaching with Sok Sovandara tailored to your schedule, strategy, and execution gaps.',
      'membership.t3Price': 'Limited',
      'membership.t3Period': 'Few seats open per month',
      'membership.t3f1': 'Everything in Pro Blueprint',
      'membership.t3f2': 'Direct 1-on-1 coaching with Sok Sovandara',
      'membership.t3f3': 'Personalized trade & journal audits',
      'membership.t3f4': 'Live private execution & Q&A sessions',
      'membership.t3f5': 'Custom risk plan for personal/funded capital',
      'membership.t3Cta': 'Contact Mentor',

      'about.tag': 'Our Story & Philosophy',
      'about.role': 'Founder & Lead Mentor • Blueprintx',
      'about.title': 'Built on Process, Not Hype.',
      'about.p1': 'Blueprintx was founded by Sok Sovandara after years of navigating volatile markets, blown expectations, and noisy retail advice. The turning point wasn\'t finding a secret indicator—it was building a written, repeatable blueprint rooted in higher-timeframe clarity and strict risk control.',
      'about.p2': 'Today, Blueprintx serves ambitious Cambodian and international traders with honest education in both English and Khmer—focusing on skill development, emotional composure, and long-term capital preservation over quick promises.',
      'about.quote': '“Your job as a trader is not to predict every candle. Your job is to protect your downside, execute your plan when probabilities align, and stay disciplined enough to let time do the work.”',
      'about.v1Title': 'Risk First',
      'about.v1Desc': 'Capital preservation precedes every entry setup and target.',
      'about.v2Title': 'Clarity & Structure',
      'about.v2Desc': 'Simple, rule-based market bias that eliminates emotional guessing.',
      'about.v3Title': 'Full Transparency',
      'about.v3Desc': 'Both wins and losses are reviewed openly to sharpen execution.',
      'about.v4Title': 'Accountability',
      'about.v4Desc': 'A focused peer environment committed to continuous improvement.',

      'contact.tag': 'Get in Touch',
      'contact.title': 'Ready to Build Your Trading Blueprint?',
      'contact.desc': 'Submit your details to request cohort information, mentorship availability, or free community guidance. For the fastest reply, message Sok Sovandara directly on Telegram.',
      'contact.tgLabel': 'Direct Telegram Contact',
      'contact.socialLabel': 'Connect on Social Platforms',

      'form.nameLabel': 'Full Name',
      'form.namePlaceholder': 'e.g. sok sovandara',
      'form.handleLabel': 'Telegram Handle or Email',
      'form.handlePlaceholder': '@yourusername or email@example.com',
      'form.expLabel': 'Trading Experience Level',
      'form.expPlaceholder': 'Select your current level',
      'form.expBeginner': 'Beginner (0–6 months)',
      'form.expIntermediate': 'Intermediate (6 months – 2 years)',
      'form.expAdvanced': 'Experienced (2+ years / Seeking funded scale)',
      'form.msgLabel': 'Message or Goal',
      'form.msgPlaceholder': 'Tell us what you want to achieve (e.g. Pro Blueprint, 1-on-1 mentorship, risk management)...',
      'form.submit': 'Submit Request',
      'form.successTitle': 'Registration Details Ready!',
      'form.successDesc': 'Thank you for reaching out to Blueprintx. To confirm your spot immediately, send a quick message directly to Sok Sovandara on Telegram.',
      'form.successCta': 'Message @sovandarasok on Telegram',
      'form.reset': 'Send Another Message',

      'form.errName': 'Please enter your full name (at least 2 characters).',
      'form.errHandle': 'Please enter a valid @telegram handle or email address.',
      'form.errExp': 'Please select your trading experience level.',
      'form.errMsg': 'Please share a short message or goal (at least 10 characters).',

      'footer.tagline': 'Structured trading education, market frameworks, and disciplined community mentorship.',
      'footer.disclaimer': '<strong>Risk Disclaimer:</strong> Trading foreign exchange, commodities (including XAUUSD), indices, and leveraged financial products carries substantial risk of loss and is not suitable for every investor. All content, market ideas, and educational resources shared by Blueprintx are for educational and informational purposes only and do not constitute financial, investment, or licensed advisory services. Past performance or illustrative records do not guarantee future results.',
      'footer.copyright': '© 2026 Blueprintx. All rights reserved.',
      'footer.builtWith': 'Founded by Sok Sovandara • Pure Web Architecture',

      'modal.videoTitle': 'Blueprintx Intro Briefing',
      'modal.videoReady': 'Intro Video Slot Ready',
      'modal.videoHint': 'Embed your YouTube, Vimeo, or MP4 briefing video here directly inside index.html. Until then, join the live Telegram channel for free breakdowns.',
      'modal.joinTg': 'Watch Free Breakdowns on Telegram',
      'modal.takeaways': 'Key Takeaways',
      'modal.lessonCta': 'Get Full Breakdown on Telegram',
      'modal.sampleBadge': 'Sample Preview — Replace with verified screenshot/certificate',
      'modal.lbAccount': 'Account',
      'modal.lbDate': 'Date',
      'modal.lbDrawdown': 'Max Drawdown',
      'modal.lbRR': 'Avg. R:R'
    },

    km: {
      'nav.home': 'ទំព័រដើម',
      'nav.proof': 'ភស្តុតាង និងលទ្ធផល',
      'nav.lessons': 'មេរៀនឥតគិតថ្លៃ',
      'nav.membership': 'សមាជិកភាព',
      'nav.about': 'អំពីយើង',
      'nav.contact': 'ទំនាក់ទំនង',
      'nav.join': 'ចូលរួម Telegram',

      'hero.badge': 'មជ្ឈមណ្ឌលជួញដូរ Blueprintx • ដឹកនាំដោយ សុខ សុវណ្ណដារ៉ា',
      'hero.title': 'ស្ទាត់ជំនាញទីផ្សារដោយ<span class="text-gradient">រចនាសម្ព័ន្ធ</span> និងវិន័យ។',
      'hero.subtitle': 'គ្រប់គ្រងហានិភ័យជាមុន អនុវត្តផែនការច្បាស់លាស់ជាបន្ទាប់ និងរក្សាចិត្តសាស្ត្រជានិច្ច។ ចូលរួមសហគមន៍ជួញដូរដែលផ្តោតលើប្រព័ន្ធវិភាគពិតប្រាកដ ទិសដៅទីផ្សារប្រចាំថ្ងៃ និងភស្តុតាងច្បាស់លាស់។',
      'hero.ctaPrimary': 'ចូលរួមសហគមន៍ Blueprintx',
      'hero.ctaSecondary': 'មើលភស្តុតាង និងលទ្ធផល',
      'hero.microNote': 'ទាក់ទងគ្រូបង្ហាត់ផ្ទាល់តាម Telegram (@sovandarasok) • ភាសាខ្មែរ និង EN',
      'hero.videoLabel': 'មើលវីដេអូសង្ខេប',
      'hero.videoTitle': 'របៀបដំណើរការប្រព័ន្ធជួញដូរ Blueprintx',

      'stats.members': 'សមាជិកសកម្មក្នុងសហគមន៍',
      'stats.funded': 'វិញ្ញាបនបត្រគណនី Funded',
      'stats.winRate': 'អត្រាឈ្នះមធ្យមតាមដាន*',
      'stats.yrsUnit': 'ឆ្នាំ',
      'stats.experience': 'បទពិសោធន៍ទីផ្សារពិត',

      'method.kicker': 'វិធីសាស្ត្រ BLUEPRINTX',
      'method.sub': 'ជំហានប្រតិបត្តិ ៦ ចំណុច ដែលអាចអនុវត្តម្តងហើយម្តងទៀតដើម្បីបញ្ឈប់ការទាយស្មាន។',
      'method.s1': 'ទិសដៅ HTF',
      'method.s2': 'រចនាសម្ព័ន្ធ',
      'method.s3': 'សាច់ប្រាក់ងាយស្រួល',
      'method.s4': 'ចំណុចចូល POI',
      'method.s5': 'កំណត់ហានិភ័យ',
      'method.s6': 'កត់ត្រាកំណត់ហេតុ',

      'proof.tag': 'ភស្តុតាង និងកំណត់ត្រា',
      'proof.title': 'សមិទ្ធផល ការដកប្រាក់ និងភស្តុតាង',
      'proof.desc': 'កំណត់ត្រាតម្លាភាពនៃការប្រឡងគណនី Funded ការដកប្រាក់ចំណេញ និងវិន័យនៃការអនុវត្ត។ ចុចលើជួរណាមួយ ឬវិញ្ញាបនបត្រ ដើម្បីមើលរូបភាពពេញ។',
      'proof.filterAll': 'កំណត់ត្រាទាំងអស់',
      'proof.filterPayout': 'ការដកប្រាក់',
      'proof.filterFunded': 'គណនី Funded',
      'proof.filterChallenge': 'ការប្រឡងវាយតម្លៃ',
      'proof.sampleNote': '*ទិន្នន័យគំរូសម្រាប់បង្ហាញ — អាចជំនួសដោយរបាយការណ៍ពិតប្រាកដ',
      'proof.colDate': 'កាលបរិច្ឆេទ',
      'proof.colMilestone': 'សមិទ្ធផល / គណនី',
      'proof.colResult': 'លទ្ធផល / ទឹកប្រាក់',
      'proof.colStatus': 'ស្ថានភាព',
      'proof.colProof': 'ភស្តុតាង',
      'proof.viewBtn': 'មើល',
      'proof.statusVerified': 'បានដកប្រាក់ពិត',
      'proof.statusFunded': 'គណនី Funded',
      'proof.statusPassed': 'ជាប់ដំណាក់កាល',
      'proof.galleryTitle': 'វិញ្ញាបនបត្រ និងរូបភាពការជួញដូរ',
      'proof.galleryDesc': 'ចុចលើវិញ្ញាបនបត្រ ឬកាតក្រាហ្វណាមួយ ដើម្បីពង្រីកមើលច្បាស់។',

      'lessons.tag': 'មជ្ឈមណ្ឌលសិក្សាឥតគិតថ្លៃ',
      'lessons.title': 'មេរៀនឥតគិតថ្លៃ និងគំនិតទីផ្សារ',
      'lessons.desc': 'ចាប់ផ្តើមសាងសង់មូលដ្ឋានគ្រឹះដោយឥតគិតថ្លៃ។ ស្វែងយល់ពីរចនាសម្ព័ន្ធទីផ្សារ ការគ្រប់គ្រងហានិភ័យ ចិត្តសាស្ត្រ និងទស្សនវិស័យប្រចាំសប្តាហ៍។',
      'lessons.catAll': 'ទាំងអស់',
      'lessons.catStructure': 'រចនាសម្ព័ន្ធទីផ្សារ',
      'lessons.catRisk': 'គ្រប់គ្រងហានិភ័យ',
      'lessons.catPsychology': 'ចិត្តសាស្ត្រ',
      'lessons.catOutlook': 'ទស្សនវិស័យប្រចាំសប្តាហ៍',
      'lessons.readWatch': 'អាន / មើល',
      'lessons.guideType': 'មេរៀនសង្ខេប',
      'lessons.videoType': 'វីដេអូពន្យល់',

      'membership.tag': 'សហគមន៍ និងការបង្ហាត់បង្រៀន',
      'membership.title': 'ជ្រើសរើសកញ្ចប់សិក្សា Blueprintx',
      'membership.desc': 'មិនថាអ្នកទើបចាប់ផ្តើមរៀនមូលដ្ឋាន ឬកំពុងពង្រីកគណនី Funded ទេ សូមជ្រើសរើសកម្រិតបង្ហាត់បង្រៀនដែលស័ក្តិសមនឹងគោលដៅរបស់អ្នក។',
      'membership.popular': 'ពេញនិយមបំផុត',

      'membership.t1Label': 'កម្រិតចាប់ផ្តើម',
      'membership.t1Name': 'សហគមន៍ឥតគិតថ្លៃ',
      'membership.t1Desc': 'ចាប់ផ្តើមសិក្សាជាមួយទិសដៅទីផ្សារប្រចាំសប្តាហ៍ និងការពិភាក្សាប្រកបដោយវិន័យ។',
      'membership.t1Price': 'ឥតគិតថ្លៃ',
      'membership.t1Period': 'ចូលរួមបានរហូត',
      'membership.t1f1': 'ប៉ុស្តិ៍ Telegram សាធារណៈរបស់ Blueprintx',
      'membership.t1f2': 'ទិសដៅម៉ាក្រូ និង XAUUSD/FX ប្រចាំសប្តាហ៍',
      'membership.t1f3': 'មគ្គុទ្ទេសក៍រចនាសម្ព័ន្ធទីផ្សារសម្រាប់អ្នកថ្មី',
      'membership.t1f4': 'ឯកសារ PDF គណនាហានិភ័យ និងបញ្ជីត្រួតពិនិត្យ',
      'membership.t1f5': 'សេចក្តីប្រកាស និងសំណួរ-ចម្លើយសហគមន៍',
      'membership.t1Cta': 'ចូល Telegram ឥតគិតថ្លៃ',

      'membership.t2Label': 'ប្រព័ន្ធពេញលេញ',
      'membership.t2Name': 'Pro Blueprint',
      'membership.t2Desc': 'កម្មវិធីសិក្សាជាជំហានៗ ផែនការជួញដូរប្រចាំថ្ងៃ និងក្រុមសិក្សាឯកជន។',
      'membership.t2Price': 'សាកសួរតម្លៃ',
      'membership.t2Period': 'សួរព័ត៌មានវគ្គសិក្សាតាម Telegram',
      'membership.t2f1': 'រួមបញ្ចូលអ្វីៗទាំងអស់ក្នុងសហគមន៍ឥតគិតថ្លៃ',
      'membership.t2f2': 'វីដេអូមេរៀន Blueprintx ពេញលេញតាមលំដាប់',
      'membership.t2f3': 'ទិសដៅ HTF និងផែនការ London/NY ប្រចាំថ្ងៃ',
      'membership.t2f4': 'ចូលក្រុម Pro ឯកជន និងវិភាគក្រាហ្វលម្អិត',
      'membership.t2f5': 'បូកសរុបទីផ្សារផ្ទាល់ និងត្រួតពិនិត្យកំណត់ហេតុប្រចាំសប្តាហ៍',
      'membership.t2f6': 'ផែនការប្រឡងយកគណនី Funded',
      'membership.t2Cta': 'ចុះឈ្មោះតាម Telegram',

      'membership.t3Label': 'បង្ហាត់ផ្ទាល់ខ្លួន',
      'membership.t3Name': '1-on-1 Mentorship / VIP',
      'membership.t3Desc': 'បង្ហាត់ផ្ទាល់ជាមួយលោក សុខ សុវណ្ណដារ៉ា ស្របតាមពេលវេលា យុទ្ធសាស្ត្រ និងចំណុចខ្វះខាតរបស់អ្នក។',
      'membership.t3Price': 'មានកំណត់',
      'membership.t3Period': 'ទទួលសិស្សតិចនាក់ក្នុងមួយខែ',
      'membership.t3f1': 'រួមបញ្ចូលអ្វីៗទាំងអស់ក្នុង Pro Blueprint',
      'membership.t3f2': 'បង្ហាត់ផ្ទាល់ 1-on-1 ជាមួយ សុខ សុវណ្ណដារ៉ា',
      'membership.t3f3': 'ពិនិត្យ និងកែលម្អកំណត់ហេតុជួញដូរផ្ទាល់ខ្លួន',
      'membership.t3f4': 'វគ្គ Live អនុវត្ត និងឆ្លើយសំណួរឯកជន',
      'membership.t3f5': 'ផែនការហានិភ័យផ្ទាល់សម្រាប់ដើមទុនពិត និង Funded',
      'membership.t3Cta': 'ទាក់ទងគ្រូបង្ហាត់',

      'about.tag': 'រឿងរ៉ាវ និងទស្សនវិជ្ជា',
      'about.role': 'ស្ថាបនិក និងគ្រូបង្ហាត់ដឹកនាំ • Blueprintx',
      'about.title': 'សាងសង់លើដំណើរការ មិនមែនការឃោសនា។',
      'about.p1': 'Blueprintx ត្រូវបានបង្កើតឡើងដោយលោក សុខ សុវណ្ណដារ៉ា បន្ទាប់ពីឆ្លងកាត់បទពិសោធន៍ទីផ្សារឡើងចុះខ្លាំង និងដំបូន្មានច្របូកច្របល់ជាច្រើនឆ្នាំ។ ចំណុចរបត់ពិតប្រាកដមិនមែនជាការរកឃើញ Indicator សម្ងាត់ទេ ប៉ុន្តែជាការបង្កើតផែនការសរសេរច្បាស់លាស់ដោយផ្អែកលើរចនាសម្ព័ន្ធ Timeframe ធំ និងការគ្រប់គ្រងហានិភ័យយ៉ាងតឹងរ៉ឹង។',
      'about.p2': 'បច្ចុប្បន្ន Blueprintx ផ្តល់ការអប់រំដ៏ស្មោះត្រង់ទាំងភាសាខ្មែរ និងអង់គ្លេស សម្រាប់អ្នកជួញដូរដែលចង់អភិវឌ្ឍជំនាញពិត រក្សាអារម្មណ៍នឹងនរ និងការពារដើមទុនរយៈពេលវែង ជាជាងការសន្យាចំណេញលឿន។',
      'about.quote': '«ភារកិច្ចរបស់អ្នកជាអ្នកជួញដូរ មិនមែនទាយទៀនគ្រប់ដើមនោះទេ។ ភារកិច្ចរបស់អ្នកគឺការពារការខាតបង់ អនុវត្តផែនការនៅពេលឱកាសស្របគ្នា និងរក្សាវិន័យឱ្យពេលវេលាជួយធ្វើការ។»',
      'about.v1Title': 'ហានិភ័យជាមុន',
      'about.v1Desc': 'ការការពារដើមទុនតែងតែឈរលើគេ មុនរាល់ការចូលជួញដូរ។',
      'about.v2Title': 'ច្បាស់លាស់ និងមានរចនាសម្ព័ន្ធ',
      'about.v2Desc': 'ទិសដៅទីផ្សារតាមច្បាប់សាមញ្ញ កាត់បន្ថយការទាយតាមអារម្មណ៍។',
      'about.v3Title': 'តម្លាភាពពេញលេញ',
      'about.v3Desc': 'ទាំងការឈ្នះ និងការចាញ់ ត្រូវបានពិនិត្យដោយបើកចំហដើម្បីកែលម្អ។',
      'about.v4Title': 'ទំនួលខុសត្រូវ',
      'about.v4Desc': 'បរិយាកាសសហគមន៍ដែលលើកទឹកចិត្តការអភិវឌ្ឍជាប់ជានិច្ច។',

      'contact.tag': 'ទំនាក់ទំនង',
      'contact.title': 'ត្រៀមខ្លួនសាងសង់ផែនការជួញដូររបស់អ្នកហើយឬនៅ?',
      'contact.desc': 'សូមបំពេញព័ត៌មានខាងក្រោមដើម្បីស្នើសុំព័ត៌មានវគ្គសិក្សា ការបង្ហាត់បង្រៀន ឬចូលរួមសហគមន៍។ ដើម្បីទទួលបានការឆ្លើយតបលឿនបំផុត សូមផ្ញើសារផ្ទាល់ទៅលោក សុខ សុវណ្ណដារ៉ា តាម Telegram។',
      'contact.tgLabel': 'ទំនាក់ទំនង Telegram ផ្ទាល់',
      'contact.socialLabel': 'ភ្ជាប់ទំនាក់ទំនងលើបណ្តាញសង្គម',

      'form.nameLabel': 'ឈ្មោះពេញ',
      'form.namePlaceholder': 'ឧ. ចាន់ តារា',
      'form.handleLabel': 'គណនី Telegram ឬ អ៊ីមែល',
      'form.handlePlaceholder': '@yourusername ឬ email@example.com',
      'form.expLabel': 'កម្រិតបទពិសោធន៍ជួញដូរ',
      'form.expPlaceholder': 'ជ្រើសរើសកម្រិតបច្ចុប្បន្នរបស់អ្នក',
      'form.expBeginner': 'អ្នកចាប់ផ្តើមដំបូង (០–៦ ខែ)',
      'form.expIntermediate': 'កម្រិតមធ្យម (៦ ខែ – ២ ឆ្នាំ)',
      'form.expAdvanced': 'មានបទពិសោធន៍ (២ ឆ្នាំឡើង / ចង់ពង្រីកគណនី Funded)',
      'form.msgLabel': 'សារ ឬ គោលដៅ',
      'form.msgPlaceholder': 'ប្រាប់ពីអ្វីដែលអ្នកចង់សម្រេច (ឧ. Pro Blueprint, បង្ហាត់ 1-on-1, គ្រប់គ្រងហានិភ័យ)...',
      'form.submit': 'ផ្ញើសំណើ',
      'form.successTitle': 'ព័ត៌មានចុះឈ្មោះរួចរាល់ហើយ!',
      'form.successDesc': 'អរគុណសម្រាប់ការទាក់ទង Blueprintx។ ដើម្បីបញ្ជាក់កន្លែងភ្លាមៗ សូមផ្ញើសារផ្ទាល់ទៅលោក សុខ សុវណ្ណដារ៉ា តាម Telegram។',
      'form.successCta': 'ផ្ញើសារទៅ @sovandarasok លើ Telegram',
      'form.reset': 'ផ្ញើសារផ្សេងទៀត',

      'form.errName': 'សូមបញ្ចូលឈ្មោះពេញរបស់អ្នក (យ៉ាងតិច ២ តួអក្សរ)។',
      'form.errHandle': 'សូមបញ្ចូល @telegram ឬ អ៊ីមែល ដែលត្រឹមត្រូវ។',
      'form.errExp': 'សូមជ្រើសរើសកម្រិតបទពិសោធន៍ជួញដូររបស់អ្នក។',
      'form.errMsg': 'សូមសរសេរសារ ឬ គោលដៅខ្លី (យ៉ាងតិច ១០ តួអក្សរ)។',

      'footer.tagline': 'ការអប់រំជួញដូរដែលមានរចនាសម្ព័ន្ធ ប្រព័ន្ធវិភាគទីផ្សារ និងសហគមន៍ប្រកបដោយវិន័យ។',
      'footer.disclaimer': '<strong>សេចក្តីបញ្ជាក់អំពីហានិភ័យ៖</strong> ការជួញដូរ Forex, មាស (XAUUSD), សន្ទស្សន៍ និងផលិតផលហិរញ្ញវត្ថុមានហានិភ័យខ្ពស់នៃការខាតបង់ ហើយមិនស័ក្តិសមសម្រាប់អ្នកវិនិយោគគ្រប់រូបនោះទេ។ ខ្លឹមសារ គំនិតទីផ្សារ និងធនធានសិក្សាទាំងអស់ដែលចែករំលែកដោយ Blueprintx គឺសម្រាប់គោលបំណងអប់រំ និងព័ត៌មានតែប៉ុណ្ណោះ មិនមែនជាការប្រឹក្សាហិរញ្ញវត្ថុ ឬវិនិយោគឡើយ។ លទ្ធផលអតីតកាល ឬទិន្នន័យគំរូ មិនធានាលទ្ធផលនាពេលអនាគតទេ។',
      'footer.copyright': '© 2026 Blueprintx. រក្សាសិទ្ធិគ្រប់យ៉ាង។',
      'footer.builtWith': 'ស្ថាបនិក សុខ សុវណ្ណដារ៉ា • បង្កើតដោយ Pure Web',

      'modal.videoTitle': 'វីដេអូណែនាំ Blueprintx',
      'modal.videoReady': 'ទីតាំងវីដេអូណែនាំរួចរាល់',
      'modal.videoHint': 'អ្នកអាចដាក់វីដេអូ YouTube, Vimeo ឬ MP4 ផ្ទាល់នៅក្នុង index.html។ ឥឡូវនេះសូមចូលរួមប៉ុស្តិ៍ Telegram ដើម្បីមើលការវិភាគឥតគិតថ្លៃ។',
      'modal.joinTg': 'មើលការវិភាគឥតគិតថ្លៃលើ Telegram',
      'modal.takeaways': 'ចំណុចសំខាន់ៗ',
      'modal.lessonCta': 'ទទួលការវិភាគពេញលេញលើ Telegram',
      'modal.sampleBadge': 'គំរូបង្ហាញ — ជំនួសដោយរូបភាពវិញ្ញាបនបត្រពិតប្រាកដ',
      'modal.lbAccount': 'គណនី',
      'modal.lbDate': 'កាលបរិច្ឆេទ',
      'modal.lbDrawdown': 'Drawdown អតិបរមា',
      'modal.lbRR': 'មធ្យម R:R'
    }
  };

  /* -----------------------------------------------------------------------
     2. Proof Track Record & Certificate Gallery Data
        (Illustrative sample records — replace with Sok Sovandara's verified data)
     ----------------------------------------------------------------------- */
  const PROOF_RECORDS = [
    {
      iid: 'FP-PHASE1-2026',
    date: '2026-06-10',
    category: 'challenge',
    milestone: {
      en: 'FundingPips Phase One Passed',
      km: 'ជាប់ FundingPips ដំណាក់កាលទី ១'
    },
    account: 'Evaluation Stage • Sovandara S',
    result: 'Phase 1 Passed',
    status: 'passed',
    image: '2.png',
    verifiedLabel: {
      en: 'Verified Certificate • FundingPips',
      km: 'វិញ្ញាបនបត្រពិត • FundingPips'
    }
  },
    {
      id: 'BPX-2026-011',
      date: '2026-11-04',
      category: 'funded',
      milestone: { en: 'Funded Account Activation', km: 'បើកដំណើរការគណនី Funded' },
      account: '$100,000 Evaluation Passed',
      result: '$100K Funded',
      status: 'funded',
      drawdown: '2.1%',
      rr: '1 : 2.9',
      chartPath: 'M0,56 L30,50 L60,44 L90,46 L120,30 L150,26 L180,18 L220,10'
    },
    {
      id: 'BPX-2026-009',
      date: '2026-10-16',
      category: 'payout',
      milestone: { en: 'Profit Split Settlement', km: 'ការទូទាត់ភាគលាភចំណេញ' },
      account: '$50,000 Swing Account',
      result: '+$2,640.00',
      status: 'verified',
      drawdown: '1.4%',
      rr: '1 : 3.6',
      chartPath: 'M0,50 L36,46 L70,34 L104,38 L138,22 L174,15 L220,8'
    },
    {
      id: 'BPX-2026-007',
      date: '2026-09-29',
      category: 'challenge',
      milestone: { en: 'Phase 2 Target Achieved', km: 'សម្រេចគោលដៅដំណាក់កាលទី ២' },
      account: '$100,000 Prop Challenge',
      result: '+5.4% Gain',
      status: 'passed',
      drawdown: '1.9%',
      rr: '1 : 2.7',
      chartPath: 'M0,54 L34,42 L68,45 L100,32 L134,26 L168,20 L220,12'
    },
    {
      id: 'BPX-2026-004',
      date: '2026-09-10',
      category: 'payout',
      milestone: { en: 'Monthly Consistency Payout', km: 'ការដកប្រាក់ប្រចាំខែដោយភាពទៀងទាត់' },
      account: '$50,000 Funded Account',
      result: '+$1,950.00',
      status: 'verified',
      drawdown: '1.2%',
      rr: '1 : 3.0',
      chartPath: 'M0,48 L36,44 L72,38 L108,30 L144,24 L180,14 L220,9'
    },
    {
      id: 'BPX-2026-002',
      date: '2026-08-21',
      category: 'challenge',
      milestone: { en: 'Phase 1 Evaluation Cleared', km: 'ជាប់ការវាយតម្លៃដំណាក់កាលទី ១' },
      account: '$100,000 Prop Challenge',
      result: '+8.2% Gain',
      status: 'passed',
      drawdown: '2.4%',
      rr: '1 : 3.1',
      chartPath: 'M0,58 L32,52 L64,40 L96,42 L128,28 L160,18 L192,14 L220,7'
    }
  ];

  /* -----------------------------------------------------------------------
     3. Free Lessons / Market Ideas Data
     ----------------------------------------------------------------------- */
  const LESSONS_DATA = [
    {
      id: 'lesson-1',
      category: 'structure',
      type: 'guide',
      duration: '8 min read',
      thumbType: 'image',
      catLabel: { en: 'Market Structure', km: 'រចនាសម្ព័ន្ធទីផ្សារ' },
      title: {
        en: 'Higher-Timeframe Bias: Reading Daily & H4 Flow Clearly',
        km: 'ទិសដៅ Timeframe ធំ៖ ការអានលំហូរ Daily និង H4 ឱ្យច្បាស់'
      },
      excerpt: {
        en: 'Stop fighting momentum. Learn how to map clean swing highs, swing lows, and protected ranges before opening lower-timeframe charts.',
        km: 'បញ្ឈប់ការជួញដូរបញ្រ្ចាសកម្លាំងទីផ្សារ។ រៀនគូស Swing High, Swing Low និងតំបន់ការពារមុនពេលចូលមើលក្រាហ្វតូច។'
      },
      takeaways: {
        en: [
          'Always define Daily bias first before looking for H1/M15 execution triggers.',
          'Distinguish between valid Break of Structure (BOS) and liquidity sweeps.',
          'Wait for price to return into premium/discount zones before planning entries.'
        ],
        km: [
          'កំណត់ទិសដៅ Daily ជាមុនសិន មុនស្វែងរកសញ្ញាចូលលើ H1/M15។',
          'បែងចែកឱ្យច្បាស់រវាងការបំបែករចនាសម្ព័ន្ធពិត (BOS) និងការបោសសម្អាតសាច់ប្រាក់ (Liquidity Sweep)។',
          'រង់ចាំតម្លៃត្រឡប់ចូលតំបន់ Premium/Discount មុនរៀបចំផែនការចូល។'
        ]
      }
    },
    {
      id: 'lesson-2',
      category: 'risk',
      type: 'guide',
      duration: '6 min read',
      thumbType: 'risk-curve',
      catLabel: { en: 'Risk Management', km: 'គ្រប់គ្រងហានិភ័យ' },
      title: {
        en: 'The 1% Rule & Asymmetric Risk-to-Reward Sizing',
        km: 'ច្បាប់ហានិភ័យ ១% និងការកំណត់ទំហំ Lot តាម R:R'
      },
      excerpt: {
        en: 'Why protecting drawdown matters more than win rate. Master position sizing math so losing streaks never derail your account.',
        km: 'ហេតុអ្វីបានជាការការពារ Drawdown សំខាន់ជាងអត្រាឈ្នះ។ ស្ទាត់ជំនាញការគណនា Lot ដើម្បីកុំឱ្យការចាញ់បន្តបន្ទាប់បំផ្លាញគណនី។'
      },
      takeaways: {
        en: [
          'Cap risk strictly between 0.5% and 1.0% per trade idea.',
          'At a 1:3 R:R ratio, even a 35% win rate produces positive expectancy.',
          'Define daily maximum loss rules and walk away automatically when hit.'
        ],
        km: [
          'កំណត់ហានិភ័យតឹងរ៉ឹងចន្លោះ ០.៥% ទៅ ១.០% ក្នុងមួយប្រតិបត្តិការ។',
          'ជាមួយសមាមាត្រ R:R 1:3 ទោះអត្រាឈ្នះ ៣៥% ក៏អាចបង្កើតផលចំណេញវិជ្ជមាន។',
          'កំណត់ដែនកំណត់ខាតប្រចាំថ្ងៃ ហើយឈប់ជួញដូរភ្លាមនៅពេលដល់កម្រិត។'
        ]
      }
    },
    {
      id: 'lesson-3',
      category: 'psychology',
      type: 'video',
      duration: '12 min watch',
      thumbType: 'mindset',
      catLabel: { en: 'Psychology', km: 'ចិត្តសាស្ត្រ' },
      title: {
        en: 'Eliminating Revenge Trading & FOMO During Volatility',
        km: 'ការលុបបំបាត់ការជួញដូរសងសឹក និង FOMO ពេលទីផ្សារឡើងចុះខ្លាំង'
      },
      excerpt: {
        en: 'Practical pre-session routines to stay calm after a stop-loss, respect your invalidation level, and avoid chasing extended candles.',
        km: 'ទម្លាប់ត្រៀមខ្លួនមុនចូលទីផ្សារដើម្បីរក្សាភាពស្ងប់ស្ងាត់ក្រោយប៉ះ Stop-Loss និងជៀសវាងការដេញតាមទៀនវែង។'
      },
      takeaways: {
        en: [
          'Treat every trade outcome as one data point in a 20-trade sample.',
          'Use a mandatory 30-minute reset timer after any full stop-loss.',
          'Log emotional state next to every chart screenshot inside your journal.'
        ],
        km: [
          'ចាត់ទុកលទ្ធផលជួញដូរមួយដូចជាទិន្នន័យមួយក្នុងចំណោម ២០ ប្រតិបត្តិការ។',
          'សម្រាកយ៉ាងតិច ៣០ នាទីបន្ទាប់ពីប៉ះ Stop-Loss ពេញ។',
          'កត់ត្រាស្ថានភាពអារម្មណ៍នៅជាប់រូបភាពក្រាហ្វក្នុងកំណត់ហេតុរបស់អ្នក។'
        ]
      }
    },
    {
      id: 'lesson-4',
      category: 'outlook',
      type: 'video',
      duration: '10 min watch',
      thumbType: 'gold-bias',
      catLabel: { en: 'Weekly Outlook', km: 'ទស្សនវិស័យប្រចាំសប្តាហ៍' },
      title: {
        en: 'XAUUSD & DXY Weekly Playbook: Key Liquidity Pools',
        km: 'ផែនការ XAUUSD និង DXY ប្រចាំសប្តាហ៍៖ តំបន់ Liquidity សំខាន់ៗ'
      },
      excerpt: {
        en: 'How we prepare Sunday game plans around major USD macro news, Asian session range sweeps, and New York overlap expansion.',
        km: 'របៀបរៀបចំផែនការថ្ងៃអាទិត្យជុំវិញព័ត៌មាន USD សំខាន់ៗ ការបោសសម្អាត Asian Range និងចលនាម៉ោង New York។'
      },
      takeaways: {
        en: [
          'Track high-impact CPI, NFP, and FOMC events before setting weekly bias.',
          'Mark previous week high/low as primary institutional liquidity magnets.',
          'Never force trades during low-volume consolidation ahead of major news.'
        ],
        km: [
          'តាមដានព័ត៌មាន CPI, NFP និង FOMC មុនកំណត់ទិសដៅប្រចាំសប្តាហ៍។',
          'កត់សម្គាល់ High/Low សប្តាហ៍មុនជាតំបន់ទាក់ទាញ Liquidity សំខាន់។',
          'កុំបង្ខំចូលទីផ្សារក្នុងអំឡុងពេលទីផ្សារស្ងាត់មុនព័ត៌មានធំ។'
        ]
      }
    },
    {
      id: 'lesson-5',
      category: 'structure',
      type: 'video',
      duration: '14 min watch',
      thumbType: 'liquidity',
      catLabel: { en: 'Market Structure', km: 'រចនាសម្ព័ន្ធទីផ្សារ' },
      title: {
        en: 'Liquidity Sweeps vs. True Breakouts: Entry Checklist',
        km: 'Liquidity Sweep ទល់នឹងការបំបែកពិត៖ បញ្ជីត្រួតពិនិត្យចំណុចចូល'
      },
      excerpt: {
        en: 'Avoid becoming the inducement. Identify engineered equal highs/lows and wait for displacement confirmation before entering.',
        km: 'ជៀសវាងការក្លាយជាចំណុចទាក់ទាញ។ ស្វែងយល់ពី Equal Highs/Lows និងរង់ចាំការបញ្ជាក់ Displacement មុនចូល។'
      },
      takeaways: {
        en: [
          'Clean equal highs/lows often act as stop-run fuel before reversal.',
          'Require energetic displacement + close beyond structure for confirmation.',
          'Keep entry criteria mechanical using a 4-point pre-trade checklist.'
        ],
        km: [
          'Equal Highs/Lows ស្អាតៗច្រើនជាចំណុច Stop-Run មុនទីផ្សារត្រឡប់។',
          'ត្រូវការ Displacement ខ្លាំង និងការបិទទៀនឆ្លងរចនាសម្ព័ន្ធជាការបញ្ជាក់។',
          'ប្រើបញ្ជីត្រួតពិនិត្យ ៤ ចំណុចមុនចុចបញ្ជាទិញ/លក់។'
        ]
      }
    },
    {
      id: 'lesson-6',
      category: 'risk',
      type: 'guide',
      duration: '7 min read',
      thumbType: 'funded',
      catLabel: { en: 'Risk Management', km: 'គ្រប់គ្រងហានិភ័យ' },
      title: {
        en: 'Passing Funded Evaluations Without Over-Leveraging',
        km: 'វិធីប្រឡងជាប់គណនី Funded ដោយមិនប្រើ Leverage ហួសហេតុ'
      },
      excerpt: {
        en: 'A conservative step-by-step drawdown management plan designed to protect prop firm accounts and scale smoothly toward payout.',
        km: 'ផែនការគ្រប់គ្រង Drawdown បែបប្រុងប្រយ័ត្ន ដើម្បីការពារគណនី Prop Firm និងឆ្ពោះទៅរកការដកប្រាក់ដោយរលូន។'
      },
      takeaways: {
        en: [
          'Start evaluations at 0.5% risk per trade until building a +2% cushion.',
          'Cut position size in half automatically during any 2% drawdown phase.',
          'Respect maximum daily loss limits with hard broker/platform alerts.'
        ],
        km: [
          'ចាប់ផ្តើមប្រឡងដោយហានិភ័យ ០.៥% ក្នុងមួយប្រតិបត្តិការ រហូតដល់បានចំណេញ +២%។',
          'បន្ថយទំហំ Lot ពាក់កណ្តាលដោយស្វ័យប្រវត្តិពេលធ្លាក់ចុះ Drawdown ២%។',
          'គោរពដែនកំណត់ខាតប្រចាំថ្ងៃជាមួយការជូនដំណឹងតឹងរ៉ឹង។'
        ]
      }
    }
  ];

  // State
  let currentLang = document.documentElement.getAttribute('lang') === 'km' ? 'km' : 'en';
  let currentProofFilter = 'all';
  let currentLessonFilter = 'all';
  let currentLightboxIndex = 0;

  /* -----------------------------------------------------------------------
     4. Helper Utilities
     ----------------------------------------------------------------------- */
  const t = (key) => (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* -----------------------------------------------------------------------
     5. Theme Management (Dark Default + localStorage)
     ----------------------------------------------------------------------- */
  function setTheme(theme) {
    const valid = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', valid);
    try { localStorage.setItem(STORAGE_THEME, valid); } catch (e) {}
  }

  function initTheme() {
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    });
  }

  /* -----------------------------------------------------------------------
     6. Language / i18n Switching (EN | ខ្មែរ + localStorage)
     ----------------------------------------------------------------------- */
  function applyTranslations() {
    document.documentElement.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = TRANSLATIONS[currentLang][key];
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = TRANSLATIONS[currentLang][key];
      if (value !== undefined) {
        el.setAttribute('placeholder', value);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Re-render dynamic data sections in the active language
    renderProofTable();
    renderProofGallery();
    renderLessonsGrid();
    refreshIcons();
  }

  function setLanguage(lang) {
    currentLang = lang === 'km' ? 'km' : 'en';
    try { localStorage.setItem(STORAGE_LANG, currentLang); } catch (e) {}
    applyTranslations();
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  /* -----------------------------------------------------------------------
     7. Proof Table & Certificate Gallery + Lightbox Modal
     ----------------------------------------------------------------------- */
  function getStatusMeta(status) {
    if (status === 'verified') return { cls: 'status-verified', label: t('proof.statusVerified') };
    if (status === 'funded') return { cls: 'status-funded', label: t('proof.statusFunded') };
    return { cls: 'status-passed', label: t('proof.statusPassed') };
  }

  function renderProofTable() {
    const tbody = document.getElementById('proofTableBody');
    if (!tbody) return;

    const filtered = currentProofFilter === 'all'
      ? PROOF_RECORDS
      : PROOF_RECORDS.filter((r) => r.category === currentProofFilter);

    tbody.innerHTML = filtered.map((record) => {
      const status = getStatusMeta(record.status);
      const originalIndex = PROOF_RECORDS.findIndex((item) => item.id === record.id);
      return `
        <tr>
          <td class="cell-date tabular-nums">${escapeHtml(record.date)}</td>
          <td>
            <div class="cell-milestone-title">${escapeHtml(record.milestone[currentLang])}</div>
            <div class="cell-milestone-sub">${escapeHtml(record.account)} • ${escapeHtml(record.id)}</div>
          </td>
          <td class="cell-result tabular-nums">${escapeHtml(record.result)}</td>
          <td><span class="status-badge ${status.cls}">${escapeHtml(status.label)}</span></td>
          <td class="td-action">
            <button type="button" class="proof-trigger-btn" data-open-lightbox="${originalIndex}">
              <i data-lucide="maximize-2"></i>
              <span>${escapeHtml(t('proof.viewBtn'))}</span>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-open-lightbox')));
      });
    });
  }

  function buildEquitySvg(pathD, uniqueId) {
    return `
      <svg class="cert-chart-svg" viewBox="0 0 220 64" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="eqGrad-${uniqueId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${pathD} L220,64 L0,64 Z" fill="url(#eqGrad-${uniqueId})"/>
        <path d="${pathD}" stroke="#10B981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderProofGallery() {
    const gallery = document.getElementById('proofGallery');
    if (!gallery) return;

    const showcase = PROOF_RECORDS.slice(0, 4);
    gallery.innerHTML = showcase.map((item, idx) => {
      const status = getStatusMeta(item.status);
      const visualMarkup = item.image
        ? `<div class="cert-visual cert-visual-img">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.milestone[currentLang])}" class="cert-real-img" loading="lazy" />
            <span class="cert-zoom-hint" aria-hidden="true"><i data-lucide="zoom-in"></i></span>
          </div>`
        : `<div class="cert-visual">
            <div class="cert-top-row">
              <span>BLUEPRINTX</span>
              <span class="cert-seal"><i data-lucide="shield-check"></i></span>
            </div>
            <div>
              <div class="cert-amount tabular-nums">${escapeHtml(item.result)}</div>
              <div class="cert-subline">${escapeHtml(item.account)}</div>
            </div>
            ${buildEquitySvg(item.chartPath, `card-${idx}`)}
            <span class="cert-zoom-hint" aria-hidden="true"><i data-lucide="zoom-in"></i></span>
          </div>`;

      return `
        <button type="button" class="cert-card" data-open-lightbox="${idx}" aria-label="${escapeHtml(item.milestone[currentLang])}">
          ${visualMarkup}
          <div class="cert-footer">
            <div class="cert-title">${escapeHtml(item.milestone[currentLang])}</div>
            <div class="cert-meta tabular-nums">${escapeHtml(item.date)} • ${escapeHtml(status.label)}</div>
          </div>
        </button>
      `;
    }).join('');

    gallery.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-open-lightbox')));
      });
    });
  }

  function initProofFilters() {
    const container = document.getElementById('proofFilters');
    if (!container) return;

    container.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        container.querySelectorAll('.pill').forEach((p) => {
          p.classList.remove('active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-selected', 'true');
        currentProofFilter = pill.getAttribute('data-filter');
        renderProofTable();
        refreshIcons();
      });
    });
  }

  function renderLightboxContent() {
    const record = PROOF_RECORDS[currentLightboxIndex];
    if (!record) return;
    const status = getStatusMeta(record.status);
    const stage = document.getElementById('lightboxStage');

    document.getElementById('lightboxTitle').textContent = record.milestone[currentLang];

    if (record.image) {
      stage.classList.add('lightbox-stage-img');
      stage.innerHTML = `
        <img src="${escapeHtml(record.image)}" alt="${escapeHtml(record.milestone[currentLang])}" class="lightbox-real-img" />
      `;
      document.getElementById('lightboxMeta').innerHTML = `
        <span>${escapeHtml(t('modal.lbDate'))}: <strong class="tabular-nums">${escapeHtml(record.date)}</strong> • ${escapeHtml(record.account)}</span>
        <span>${escapeHtml((record.verifiedLabel && record.verifiedLabel[currentLang]) || status.label)}</span>
      `;
      return;
    }

    stage.classList.remove('lightbox-stage-img');
    stage.innerHTML = `
      <div class="lightbox-cert-header">
        <span class="lightbox-brand">BLUEPRINTX // PROOF CERTIFICATE</span>
        <span class="lightbox-id">${escapeHtml(record.id)}</span>
      </div>
      <div class="lightbox-amount tabular-nums">${escapeHtml(record.result)}</div>
      <div class="lightbox-desc">${escapeHtml(record.milestone[currentLang])} — <span class="status-badge ${status.cls}">${escapeHtml(status.label)}</span></div>
      <div class="lightbox-chart-wrap">${buildEquitySvg(record.chartPath, 'lightbox-stage')}</div>
      <div class="lightbox-grid">
        <div>
          <div class="lb-stat-label">${escapeHtml(t('modal.lbAccount'))}</div>
          <div class="lb-stat-val">${escapeHtml(record.account)}</div>
        </div>
        <div>
          <div class="lb-stat-label">${escapeHtml(t('modal.lbDrawdown'))}</div>
          <div class="lb-stat-val tabular-nums">${escapeHtml(record.drawdown)}</div>
        </div>
        <div>
          <div class="lb-stat-label">${escapeHtml(t('modal.lbRR'))}</div>
          <div class="lb-stat-val tabular-nums">${escapeHtml(record.rr)}</div>
        </div>
      </div>
    `;
    document.getElementById('lightboxMeta').innerHTML = `
      <span>${escapeHtml(t('modal.lbDate'))}: <strong class="tabular-nums">${escapeHtml(record.date)}</strong></span>
      <span>${escapeHtml(t('modal.sampleBadge'))}</span>
    `;
  }

  function openLightbox(index) {
    currentLightboxIndex = (index + PROOF_RECORDS.length) % PROOF_RECORDS.length;
    renderLightboxContent();
    openModal('lightboxModal');
  }

  function initLightboxNav() {
    document.getElementById('lightboxPrev')?.addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + PROOF_RECORDS.length) % PROOF_RECORDS.length;
      renderLightboxContent();
    });
    document.getElementById('lightboxNext')?.addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % PROOF_RECORDS.length;
      renderLightboxContent();
    });
  }

  /* -----------------------------------------------------------------------
     8. Free Lessons Grid & Preview Modal
     ----------------------------------------------------------------------- */
  function getLessonVisualMarkup(type) {
    if (type === 'image') {
      return `<img src="assets/lesson-abstract.jpg" alt="Market structure visual" loading="lazy" />`;
    }
    const svgs = {
      'risk-curve': `
        <div class="lesson-thumb-graphic">
          <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="20" y1="95" x2="260" y2="95" stroke="#26262B" stroke-width="1.5"/>
            <line x1="20" y1="60" x2="260" y2="60" stroke="#26262B" stroke-dasharray="4 4"/>
            <line x1="20" y1="25" x2="260" y2="25" stroke="#26262B" stroke-dasharray="4 4"/>
            <path d="M24 88 C65 82, 85 72, 120 62 C155 52, 175 40, 215 26 C235 20, 246 18, 256 15" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
            <circle cx="120" cy="62" r="5" fill="#10B981"/>
            <circle cx="256" cy="15" r="5" fill="#34D399"/>
          </svg>
        </div>`,
      'mindset': `
        <div class="lesson-thumb-graphic">
          <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="140" cy="60" r="42" stroke="#10B981" stroke-opacity="0.25" stroke-width="1.5"/>
            <circle cx="140" cy="60" r="28" stroke="#10B981" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 5"/>
            <circle cx="140" cy="60" r="10" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="2"/>
            <line x1="40" y1="60" x2="90" y2="60" stroke="#36363D" stroke-width="1.5"/>
            <line x1="190" y1="60" x2="240" y2="60" stroke="#36363D" stroke-width="1.5"/>
          </svg>
        </div>`,
      'gold-bias': `
        <div class="lesson-thumb-graphic">
          <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g stroke="#10B981" stroke-width="2">
              <line x1="46" y1="44" x2="46" y2="96"/><rect x="40" y="58" width="12" height="24" rx="2" fill="#10B981" fill-opacity="0.3"/>
              <line x1="86" y1="36" x2="86" y2="82"/><rect x="80" y="46" width="12" height="26" rx="2" fill="#10B981"/>
              <line x1="126" y1="42" x2="126" y2="86"/><rect x="120" y="52" width="12" height="20" rx="2" fill="#26262B" stroke="#71717A"/>
              <line x1="166" y1="26" x2="166" y2="74"/><rect x="160" y="34" width="12" height="28" rx="2" fill="#10B981"/>
              <line x1="206" y1="18" x2="206" y2="60"/><rect x="200" y="24" width="12" height="24" rx="2" fill="#34D399"/>
              <line x1="240" y1="12" x2="240" y2="48"/><rect x="234" y="18" width="12" height="18" rx="2" fill="#10B981"/>
            </g>
          </svg>
        </div>`,
      'liquidity': `
        <div class="lesson-thumb-graphic">
          <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="24" y1="38" x2="256" y2="38" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="6 4"/>
            <path d="M28 76 L64 40 L94 64 L132 39 L164 62 L188 22 L214 58 L252 94" stroke="#10B981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="188" cy="22" r="5" fill="#F59E0B"/>
          </svg>
        </div>`,
      'funded': `
        <div class="lesson-thumb-graphic">
          <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="44" y="24" width="192" height="72" rx="10" stroke="#10B981" stroke-opacity="0.45" stroke-width="1.5" fill="#10B981" fill-opacity="0.06"/>
            <rect x="64" y="46" width="54" height="8" rx="4" fill="#10B981"/>
            <rect x="64" y="64" width="102" height="6" rx="3" fill="#26262B"/>
            <rect x="64" y="76" width="76" height="6" rx="3" fill="#26262B"/>
            <circle cx="204" cy="60" r="16" fill="#10B981" fill-opacity="0.18" stroke="#10B981" stroke-width="1.5"/>
            <path d="M197 60 L202 65 L212 55" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>`
    };
    return svgs[type] || svgs['risk-curve'];
  }

  function renderLessonsGrid() {
    const grid = document.getElementById('lessonsGrid');
    if (!grid) return;

    const filtered = currentLessonFilter === 'all'
      ? LESSONS_DATA
      : LESSONS_DATA.filter((item) => item.category === currentLessonFilter);

    grid.innerHTML = filtered.map((lesson) => {
      const iconName = lesson.type === 'video' ? 'play-circle' : 'file-text';
      const typeLabel = lesson.type === 'video' ? t('lessons.videoType') : t('lessons.guideType');

      return `
        <article class="lesson-card">
          <div class="lesson-thumb">
            ${getLessonVisualMarkup(lesson.thumbType)}
            <span class="lesson-cat-badge">${escapeHtml(lesson.catLabel[currentLang])}</span>
            <span class="lesson-duration tabular-nums">${escapeHtml(lesson.duration)}</span>
          </div>
          <div class="lesson-body">
            <h3 class="lesson-title">${escapeHtml(lesson.title[currentLang])}</h3>
            <p class="lesson-excerpt">${escapeHtml(lesson.excerpt[currentLang])}</p>
            <div class="lesson-footer">
              <span class="lesson-type">
                <i data-lucide="${iconName}"></i>
                <span>${escapeHtml(typeLabel)}</span>
              </span>
              <button type="button" class="lesson-read-btn" data-open-lesson="${lesson.id}">
                <span>${escapeHtml(t('lessons.readWatch'))}</span>
                <i data-lucide="arrow-right"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLessonModal(btn.getAttribute('data-open-lesson'));
      });
    });
  }

  function initLessonFilters() {
    const bar = document.getElementById('lessonFilters');
    if (!bar) return;

    bar.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentLessonFilter = btn.getAttribute('data-category');
        renderLessonsGrid();
        refreshIcons();
      });
    });
  }

  function openLessonModal(lessonId) {
    const lesson = LESSONS_DATA.find((l) => l.id === lessonId);
    if (!lesson) return;

    const typeLabel = lesson.type === 'video' ? t('lessons.videoType') : t('lessons.guideType');
    document.getElementById('lessonModalBadge').textContent = lesson.catLabel[currentLang];
    document.getElementById('lessonModalTitle').textContent = lesson.title[currentLang];
    document.getElementById('lessonModalMeta').innerHTML = `
      <span>${escapeHtml(typeLabel)}</span>
      <span>•</span>
      <span class="tabular-nums">${escapeHtml(lesson.duration)}</span>
    `;
    document.getElementById('lessonModalVisual').innerHTML = getLessonVisualMarkup(lesson.thumbType);
    document.getElementById('lessonModalIntro').textContent = lesson.excerpt[currentLang];
    document.getElementById('lessonModalList').innerHTML = lesson.takeaways[currentLang]
      .map((point) => `<li>${escapeHtml(point)}</li>`)
      .join('');

    openModal('lessonModal');
  }

  /* -----------------------------------------------------------------------
     9. Accessible Modal System
     ----------------------------------------------------------------------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    refreshIcons();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) {
      document.body.classList.remove('modal-open');
    }
  }

  function initModals() {
    document.getElementById('heroVideoTrigger')?.addEventListener('click', () => {
      openModal('videoModal');
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not([hidden])').forEach((m) => closeModal(m.id));
        closeMobileDrawer();
      }
      const lightboxOpen = !document.getElementById('lightboxModal')?.hidden;
      if (lightboxOpen) {
        if (e.key === 'ArrowRight') {
          currentLightboxIndex = (currentLightboxIndex + 1) % PROOF_RECORDS.length;
          renderLightboxContent();
        } else if (e.key === 'ArrowLeft') {
          currentLightboxIndex = (currentLightboxIndex - 1 + PROOF_RECORDS.length) % PROOF_RECORDS.length;
          renderLightboxContent();
        }
      }
    });
  }

  /* -----------------------------------------------------------------------
     10. Mobile Navigation Drawer & Sticky Header / Scroll-Spy
     ----------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function openMobileDrawer() {
    mobileDrawer?.classList.add('open');
    drawerBackdrop?.classList.add('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'true');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop:not([hidden])')) {
      document.body.classList.remove('modal-open');
    }
  }

  function initMobileNav() {
    mobileMenuBtn?.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMobileDrawer();
      else openMobileDrawer();
    });

    drawerBackdrop?.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  function initScrollBehavior() {
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-link'));

    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 16);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progress.style.width = `${pct}%`;
      }

      // Active section scroll-spy
      let activeId = sections[0]?.id || 'home';
      const marker = y + 140;
      for (const sec of sections) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* -----------------------------------------------------------------------
     11. IntersectionObserver Scroll Reveals & Animated Stat Counters
     ----------------------------------------------------------------------- */
  function animateCounter(el) {
    const target = Number(el.getAttribute('data-target') || 0);
    const duration = 1350;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = val.toLocaleString('en-US');
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function initObservers() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Trigger counters inside visible stats bar
            entry.target.querySelectorAll('.counter:not([data-counted])').forEach((counter) => {
              counter.setAttribute('data-counted', 'true');
              animateCounter(counter);
            });
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.counter').forEach((c) => {
        c.textContent = Number(c.getAttribute('data-target') || 0).toLocaleString('en-US');
      });
    }
  }

  /* -----------------------------------------------------------------------
     12. Contact / Registration Form Validation
     ----------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('formSuccess');
    const summaryBox = document.getElementById('successSummary');
    const resetBtn = document.getElementById('resetFormBtn');
    if (!form) return;

    const nameInput = document.getElementById('fullName');
    const handleInput = document.getElementById('contactHandle');
    const expSelect = document.getElementById('experienceLevel');
    const msgInput = document.getElementById('messageText');

    const errorName = document.getElementById('errorName');
    const errorHandle = document.getElementById('errorHandle');
    const errorExp = document.getElementById('errorExp');
    const errorMsg = document.getElementById('errorMsg');

    const clearErrors = () => {
      [nameInput, handleInput, expSelect, msgInput].forEach((el) => el?.classList.remove('invalid'));
      [errorName, errorHandle, errorExp, errorMsg].forEach((el) => { if (el) el.textContent = ''; });
    };

    const isValidHandleOrEmail = (value) => {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const tgRe = /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
      return emailRe.test(value) || tgRe.test(value);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      const nameVal = nameInput.value.trim();
      const handleVal = handleInput.value.trim();
      const expVal = expSelect.value;
      const msgVal = msgInput.value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        nameInput.classList.add('invalid');
        errorName.textContent = t('form.errName');
        valid = false;
      }

      if (!isValidHandleOrEmail(handleVal)) {
        handleInput.classList.add('invalid');
        errorHandle.textContent = t('form.errHandle');
        valid = false;
      }

      if (!expVal) {
        expSelect.classList.add('invalid');
        errorExp.textContent = t('form.errExp');
        valid = false;
      }

      if (msgVal.length < 10) {
        msgInput.classList.add('invalid');
        errorMsg.textContent = t('form.errMsg');
        valid = false;
      }

      if (!valid) return;

      const expLabel = expSelect.options[expSelect.selectedIndex]?.text || expVal;
      summaryBox.innerHTML = `
        <strong>${escapeHtml(nameVal)}</strong> • ${escapeHtml(handleVal)}<br/>
        ${escapeHtml(expLabel)}<br/>
        <em>“${escapeHtml(msgVal)}”</em>
      `;

      // Update Telegram button href with optional context message
      const tgBtn = successBox.querySelector(`a[href^="${TELEGRAM_URL}"]`);
      if (tgBtn) {
        tgBtn.href = TELEGRAM_URL;
      }

      form.hidden = true;
      successBox.hidden = false;
      refreshIcons();
    });

    resetBtn?.addEventListener('click', () => {
      form.reset();
      clearErrors();
      successBox.hidden = true;
      form.hidden = false;
    });
  }

  /* -----------------------------------------------------------------------
     13. Initialize App
     ----------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguageSwitcher();
    initProofFilters();
    initLightboxNav();
    initLessonFilters();
    initModals();
    initMobileNav();
    initScrollBehavior();
    initContactForm();
    applyTranslations(); // Renders Proof Table, Proof Gallery, Lessons, and Lucide icons
    initObservers();
  });
})();
