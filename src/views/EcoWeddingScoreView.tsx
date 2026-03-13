import { useMemo, useState } from 'react'
import { ArrowLeft, Leaf, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'

type EcoWeddingScoreViewProps = {
  goBack: () => void
  openVendors: (category?: string) => void
}

type EcoLanguage = 'en' | 'mm'

type LocalizedText = Record<EcoLanguage, string>

type EcoOption = {
  label: LocalizedText
  points: number
  note: LocalizedText
}

type EcoFactor = {
  id: string
  title: LocalizedText
  subtitle: LocalizedText
  weight: number
  quickTip: LocalizedText
  options: EcoOption[]
}

const ecoFactors: EcoFactor[] = [
  {
    id: 'venue',
    title: {
      en: 'Venue & Energy',
      mm: 'ေနရာ & စွမ်းအင်',
    },
    subtitle: {
      en: 'Power usage, natural lighting, and efficiency.',
      mm: 'မီးအသုံးပြုမှု၊ သဘာဝအလင်းရောင် နှင့် ထိရောက်မှု။',
    },
    weight: 20,
    quickTip: {
      en: 'Choose venues with daytime lighting and efficient cooling systems.',
      mm: 'နေ့အလင်းရောင်ကောင်းပြီး အအေးခံစနစ်ထိရောက်သောနေရာရွေးပါ။',
    },
    options: [
      {
        label: { en: 'Conventional venue setup', mm: 'ပုံမှန်နေရာစီမံမှု' },
        points: 35,
        note: {
          en: 'High energy consumption with limited green measures.',
          mm: 'စွမ်းအင်အသုံးများပြီး အစိမ်းရောင်အစီအစဉ်နည်းပါးသည်။',
        },
      },
      {
        label: { en: 'Partly energy-efficient venue', mm: 'တစ်စိတ်တစ်ပိုင်း ထိရောက်သောနေရာ' },
        points: 68,
        note: {
          en: 'Some eco steps in place, but room to improve.',
          mm: 'Eco အစီအစဉ်အချို့ရှိသော်လည်း တိုးတက်ရန်နေရာရှိသည်။',
        },
      },
      {
        label: { en: 'Certified eco venue', mm: 'စံနှုန်းသတ်မှတ်ထားသော eco နေရာ' },
        points: 96,
        note: {
          en: 'Strong energy practices and lower carbon impact.',
          mm: 'စွမ်းအင်စနစ်ကောင်းပြီး ကာဗွန်သက်ရောက်မှုနည်းသည်။',
        },
      },
    ],
  },
  {
    id: 'food',
    title: {
      en: 'Catering & Food Waste',
      mm: 'စားဖိုမီးဖို & အစားအသောက်အလေအလွင့်',
    },
    subtitle: {
      en: 'Menu sourcing and leftovers management.',
      mm: 'မီနူးရင်းမြစ်နှင့် အစားကျန်စီမံခန့်ခွဲမှု။',
    },
    weight: 20,
    quickTip: {
      en: 'Use local seasonal menus and donate untouched surplus food.',
      mm: 'ဒေသခံရာသီအလိုက်မီနူးအသုံးပြုပြီး လက်မထိကျန်အစားအစာလှူဒါန်းပါ။',
    },
    options: [
      {
        label: { en: 'Imported-heavy buffet', mm: 'သွင်းကုန်များသော buffet' },
        points: 30,
        note: {
          en: 'Higher transport footprint and waste risk.',
          mm: 'သယ်ယူပို့ဆောင်ရေးကာဗွန်မြင့်ပြီး အလေအလွင့်အန္တရာယ်ပိုသည်။',
        },
      },
      {
        label: { en: 'Mixed local + imported menu', mm: 'ဒေသခံ + သွင်းကုန်မီနူး' },
        points: 66,
        note: {
          en: 'Balanced choice with moderate impact.',
          mm: 'သက်ရောက်မှုအလယ်အလတ်ရှိသော သဟဇာတရွေးချယ်မှု။',
        },
      },
      {
        label: { en: 'Local seasonal + donation plan', mm: 'ဒေသခံရာသီအလိုက် + လှူဒါန်းရေးအစီအစဉ်' },
        points: 95,
        note: {
          en: 'Excellent low-waste and low-mile strategy.',
          mm: 'အလေအလွင့်နည်း၊ သယ်ယူအကွာအဝေးနည်းသော မဟာဗျူဟာကောင်း။',
        },
      },
    ],
  },
  {
    id: 'attire',
    title: {
      en: 'Attire & Styling',
      mm: 'ဝတ်စားဆင်ယင်မှု & စတိုင်',
    },
    subtitle: {
      en: 'Outfit lifecycle and material sustainability.',
      mm: 'ဝတ်စုံအသုံးပြုသက်တမ်းနှင့် ပစ္စည်းတည်တံ့မှု။',
    },
    weight: 15,
    quickTip: {
      en: 'Prefer rental, reuse, or ethically sourced fabrics.',
      mm: 'ငှားရမ်း၊ ပြန်သုံး သို့မဟုတ် ethical material များကို ဦးစားပေးပါ။',
    },
    options: [
      {
        label: { en: 'Single-use fast-fashion items', mm: 'တစ်ကြိမ်သုံး fast-fashion' },
        points: 28,
        note: {
          en: 'Low reuse potential and high waste impact.',
          mm: 'ပြန်သုံးနိုင်မှုနည်းပြီး အလေအလွင့်သက်ရောက်မှုမြင့်သည်။',
        },
      },
      {
        label: { en: 'Custom pieces with partial reuse', mm: 'Custom + တစ်စိတ်တစ်ပိုင်းပြန်သုံး' },
        points: 64,
        note: {
          en: 'Better lifecycle, still moderate footprint.',
          mm: 'အသုံးပြုသက်တမ်းကောင်းသော်လည်း သက်ရောက်မှုအလယ်အလတ်ရှိသည်။',
        },
      },
      {
        label: { en: 'Rental / reused / ethical materials', mm: 'ငှားရမ်း / ပြန်သုံး / ethical material' },
        points: 94,
        note: {
          en: 'Strong circular-fashion approach.',
          mm: 'စက်ဝိုင်းဆန်သော fashion နည်းလမ်းကောင်းဖြစ်သည်။',
        },
      },
    ],
  },
  {
    id: 'decor',
    title: {
      en: 'Decor & Flowers',
      mm: 'အလှဆင်ပစ္စည်း & ပန်းအလှဆင်',
    },
    subtitle: {
      en: 'Reusable decor and floral sourcing.',
      mm: 'ပြန်သုံးနိုင်သောအလှဆင်ပစ္စည်းနှင့် ပန်းရင်းမြစ်ရွေးချယ်မှု။',
    },
    weight: 15,
    quickTip: {
      en: 'Use reusable decor and locally grown flowers.',
      mm: 'ပြန်သုံးနိုင်သော decor နှင့် ဒေသတွင်းပန်းများကိုအသုံးပြုပါ။',
    },
    options: [
      {
        label: { en: 'Mostly disposable decor', mm: 'တစ်ကြိမ်သုံး decor များအများစု' },
        points: 32,
        note: {
          en: 'High one-time waste from setup and takedown.',
          mm: 'တပ်ဆင်/ဖြုတ်သိမ်းရာတွင် တစ်ကြိမ်သုံးအလေအလွင့်များသည်။',
        },
      },
      {
        label: { en: 'Mixed reusable + disposable', mm: 'ပြန်သုံး + တစ်ကြိမ်သုံး ပေါင်းစပ်' },
        points: 65,
        note: {
          en: 'Reasonable balance, can further optimize.',
          mm: 'သင့်တော်သောညှိနှိုင်းမှုဖြစ်ပြီး ထပ်မံတိုးတက်နိုင်သည်။',
        },
      },
      {
        label: { en: 'Reusable sets + local florals', mm: 'ပြန်သုံး set + ဒေသတွင်းပန်း' },
        points: 92,
        note: {
          en: 'Excellent sustainability and waste control.',
          mm: 'တည်တံ့မှုကောင်းပြီး အလေအလွင့်ထိန်းချုပ်မှုလည်းကောင်းသည်။',
        },
      },
    ],
  },
  {
    id: 'transport',
    title: {
      en: 'Guest Transportation',
      mm: 'ဧည့်သည်သယ်ယူပို့ဆောင်ရေး',
    },
    subtitle: {
      en: 'Travel emissions from guest movement.',
      mm: 'ဧည့်သည်သွားလာမှုကြောင့် ထွက်ပေါ်သော emissions များ။',
    },
    weight: 15,
    quickTip: {
      en: 'Coordinate shuttle routes and group travel plans.',
      mm: 'Shuttle လမ်းကြောင်းနှင့် အဖွဲ့လိုက်သွားလာမှုကို စီစဉ်ပါ။',
    },
    options: [
      {
        label: { en: 'Individual travel only', mm: 'တစ်ဦးချင်းသွားလာမှုသာ' },
        points: 34,
        note: {
          en: 'Higher emissions from fragmented transport.',
          mm: 'ခွဲခြားသယ်ယူမှုကြောင့် emissions ပိုမိုမြင့်သည်။',
        },
      },
      {
        label: { en: 'Partial ride-sharing groups', mm: 'တစ်စိတ်တစ်ပိုင်း ride-sharing' },
        points: 67,
        note: {
          en: 'Moderate emission reduction strategy.',
          mm: 'Emission လျှော့ချမှုအလယ်အလတ်ရှိသောနည်းလမ်း။',
        },
      },
      {
        label: { en: 'Shuttle + grouped logistics', mm: 'Shuttle + အုပ်စုလိုက် logistics' },
        points: 91,
        note: {
          en: 'Efficient route planning with lower emissions.',
          mm: 'လမ်းကြောင်းထိရောက်ပြီး emissions နည်းစေသည်။',
        },
      },
    ],
  },
  {
    id: 'waste',
    title: {
      en: 'Waste & Materials',
      mm: 'အမှိုက်စီမံမှု & ပစ္စည်းရွေးချယ်မှု',
    },
    subtitle: {
      en: 'Paper, plastic, and disposal practices.',
      mm: 'စက္ကူ၊ ပလတ်စတစ် နှင့် စွန့်ပစ်စနစ်များ။',
    },
    weight: 15,
    quickTip: {
      en: 'Switch to digital invites and labeled recycling points.',
      mm: 'Digital ဖိတ်စာသို့ပြောင်းပြီး recycling point များကို label တပ်ပါ။',
    },
    options: [
      {
        label: { en: 'Single-use materials dominant', mm: 'တစ်ကြိမ်သုံးပစ္စည်းများအဓိက' },
        points: 30,
        note: {
          en: 'Heavy landfill dependency and low recovery.',
          mm: 'Landfill များကိုအားထားမှုမြင့်ပြီး ပြန်လည်အသုံးချမှုနည်းသည်။',
        },
      },
      {
        label: { en: 'Partial recycling practice', mm: 'တစ်စိတ်တစ်ပိုင်း recycling စနစ်' },
        points: 63,
        note: {
          en: 'Good baseline, still improvement potential.',
          mm: 'အခြေခံကောင်းသော်လည်း ထပ်မံတိုးတက်နိုင်သည်။',
        },
      },
      {
        label: { en: 'Digital-first + recycling stations', mm: 'Digital-first + recycling station များ' },
        points: 95,
        note: {
          en: 'Strong waste minimization and recovery.',
          mm: 'အမှိုက်လျှော့ချရေးနှင့် ပြန်လည်အသုံးချရေးကောင်းသည်။',
        },
      },
    ],
  },
]

const initialAnswers = Object.fromEntries(ecoFactors.map((factor) => [factor.id, null])) as Record<string, number | null>

const uiText: Record<
  EcoLanguage,
  {
    pageTitle: string
    headerDescription: string
    co2Saved: string
    wasteCut: string
    localMatch: string
    factorsAnswered: (answered: number, total: number) => string
    quickWaysToImprove: string
    reset: string
    noRecommendations: string
    discoverEcoVendors: string
    points: string
  }
> = {
  en: {
    pageTitle: 'Eco Wedding Score',
    headerDescription: 'Measure sustainability impact and unlock smarter green decisions.',
    co2Saved: 'CO2 Saved',
    wasteCut: 'Waste Cut',
    localMatch: 'Local Match',
    factorsAnswered: (answered, total) => `${answered}/${total} factors answered`,
    quickWaysToImprove: 'Quick Ways to Improve',
    reset: 'Reset',
    noRecommendations: 'Excellent work. Your plan is already highly sustainable across all measured factors.',
    discoverEcoVendors: 'Discover Eco-Friendly Vendors',
    points: 'pts',
  },
  mm: {
    pageTitle: 'Eco မင်္ဂလာပွဲ အမှတ်',
    headerDescription: 'တည်တံ့မှုသက်ရောက်မှုကိုတိုင်းတာပြီး ပိုမိုကောင်းမွန်သောအစိမ်းရောင်ဆုံးဖြတ်ချက်များရယူပါ။',
    co2Saved: 'CO2 လျှော့ချမှု',
    wasteCut: 'အလေအလွင့်လျှော့ချမှု',
    localMatch: 'ဒေသတွင်းလိုက်ဖက်မှု',
    factorsAnswered: (answered, total) => `${answered}/${total} ချက် ဖြေပြီး`,
    quickWaysToImprove: 'အမြန်တိုးတက်စေမည့် နည်းလမ်းများ',
    reset: 'ပြန်လည်စတင်',
    noRecommendations: 'အလွန်ကောင်းပါသည်။ သင့်အစီအစဉ်သည် တည်တံ့မှုဘက်တွင် အားကောင်းနေပါပြီ။',
    discoverEcoVendors: 'Eco Vendor များကို ရှာဖွေမည်',
    points: 'မှတ်',
  },
}

const getTier = (score: number, language: EcoLanguage) => {
  if (score >= 85) {
    return {
      title: language === 'en' ? 'Green Legend' : 'အစိမ်းရောင် အထူးချွန်',
      subtitle:
        language === 'en'
          ? 'Judge-ready: high-impact sustainable celebration.'
          : 'Judge များအတွက်အထင်ကြီးစေမည့် တည်တံ့မှုမြင့်မားသောအစီအစဉ်။',
      chipClass: 'bg-[#DCFCE7] text-[#166534]',
    }
  }
  if (score >= 70) {
    return {
      title: language === 'en' ? 'Eco Elegant' : 'Eco အဆင့်မြင့်',
      subtitle:
        language === 'en'
          ? 'Strong sustainability plan with clear differentiators.'
          : 'တည်တံ့မှုအစီအစဉ်ခိုင်မာပြီး ထူးခြားချက်များရှင်းလင်းသည်။',
      chipClass: 'bg-[#E0F2FE] text-[#0C4A6E]',
    }
  }
  if (score >= 55) {
    return {
      title: language === 'en' ? 'Eco Aware' : 'Eco သိရှိမှုရှိ',
      subtitle:
        language === 'en'
          ? 'Good direction. Improve a few categories for a standout result.'
          : 'လမ်းကြောင်းမှန်ကန်နေသည်။ ခေါင်းစဉ်အချို့ကိုတိုးတက်ပါက ရလဒ်ကောင်းမည်။',
      chipClass: 'bg-[#FEF3C7] text-[#854D0E]',
    }
  }
  return {
    title: language === 'en' ? 'Eco Starter' : 'Eco စတင်အဆင့်',
    subtitle:
      language === 'en'
        ? 'Great start. Quick upgrades can raise your score fast.'
        : 'စတင်မှုကောင်းပါတယ်။ အမြန်ပြင်ဆင်မှုများဖြင့် အမှတ်မြန်မြန်တိုးနိုင်သည်။',
    chipClass: 'bg-[#FFE4E6] text-[#9F1239]',
  }
}

export function EcoWeddingScoreView({ goBack, openVendors }: EcoWeddingScoreViewProps) {
  const [language, setLanguage] = useState<EcoLanguage>('en')
  const [answers, setAnswers] = useState<Record<string, number | null>>(initialAnswers)

  const text = uiText[language]

  const answeredCount = useMemo(() => Object.values(answers).filter((value) => value !== null).length, [answers])

  const score = useMemo(() => {
    const weighted = ecoFactors.reduce((sum, factor) => sum + (answers[factor.id] ?? 0) * factor.weight, 0)
    return Math.round(weighted / 100)
  }, [answers])

  const tier = useMemo(() => getTier(score, language), [score, language])

  const recommendations = useMemo(
    () =>
      ecoFactors
        .map((factor) => ({ factor, factorScore: answers[factor.id] ?? 0 }))
        .filter((entry) => entry.factorScore < 70)
        .sort((a, b) => a.factorScore - b.factorScore)
        .slice(0, 3),
    [answers],
  )

  const co2SavedKg = Math.round((score / 100) * 480)
  const wasteReducedPct = Math.round((score / 100) * 65)
  const localVendorFitPct = Math.min(95, Math.round((score / 100) * 88) + 7)

  const circleRadius = 48
  const circumference = 2 * Math.PI * circleRadius
  const strokeOffset = circumference - (score / 100) * circumference

  return (
    <motion.main
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="mx-auto min-h-screen max-w-[480px] overflow-x-hidden bg-gradient-to-b from-[#F0FDF4] via-[#F8FFFB] to-white px-4 pb-7 pt-4"
    >
      <header className="relative overflow-hidden rounded-3xl border border-[#BBF7D0] bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#22C55E] px-4 pb-5 pt-4 text-white shadow-[0_16px_32px_rgba(22,163,74,0.28)]">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/15" />
        <div className="absolute -bottom-10 right-10 h-28 w-28 rounded-full bg-white/10" />
        <button
          type="button"
          onClick={goBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20"
          aria-label="Back"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="absolute right-4 top-4 inline-flex overflow-hidden rounded-full bg-white/20 p-1">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${language === 'en' ? 'bg-white text-[#15803D]' : 'text-white'}`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('mm')}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${language === 'mm' ? 'bg-white text-[#15803D]' : 'text-white'}`}
          >
            MM
          </button>
        </div>

        <h1 className="mt-4 text-xl font-semibold tracking-tight">{text.pageTitle}</h1>
        <p className="mt-1 max-w-[90%] text-sm text-emerald-50/95">{text.headerDescription}</p>
      </header>

      <section className="mt-4 rounded-3xl border border-emerald-100 bg-white p-4 shadow-[0_12px_24px_rgba(16,185,129,0.12)]">
        <div className="flex items-center justify-between gap-4">
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r={circleRadius} stroke="#DCFCE7" strokeWidth="10" fill="none" />
              <circle
                cx="60"
                cy="60"
                r={circleRadius}
                stroke="#16A34A"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                style={{ transition: 'stroke-dashoffset 250ms ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-slate-900">{score}</span>
              <span className="text-[11px] font-semibold text-slate-500">/100</span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${tier.chipClass}`}>{tier.title}</span>
            <p className="mt-2 text-sm font-medium text-slate-800">{tier.subtitle}</p>
            <p className="mt-2 text-xs text-slate-500">{text.factorsAnswered(answeredCount, ecoFactors.length)}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-[#F0FDF4] px-2 py-2 text-center">
            <p className="text-[11px] text-slate-500">{text.co2Saved}</p>
            <p className="mt-0.5 text-sm font-semibold text-[#166534]">{co2SavedKg} kg</p>
          </div>
          <div className="rounded-2xl bg-[#ECFDF3] px-2 py-2 text-center">
            <p className="text-[11px] text-slate-500">{text.wasteCut}</p>
            <p className="mt-0.5 text-sm font-semibold text-[#166534]">{wasteReducedPct}%</p>
          </div>
          <div className="rounded-2xl bg-[#F0FDF4] px-2 py-2 text-center">
            <p className="text-[11px] text-slate-500">{text.localMatch}</p>
            <p className="mt-0.5 text-sm font-semibold text-[#166534]">{localVendorFitPct}%</p>
          </div>
        </div>
      </section>

      <section className="mt-5 space-y-5">
        {ecoFactors.map((factor) => {
          const selectedValue = answers[factor.id]
          const hasSelection = selectedValue !== null

          return (
            <article key={factor.id} className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900">{factor.title[language]}</h3>
                  {!hasSelection && <p className="mt-1 text-xs text-slate-500">{factor.subtitle[language]}</p>}
                </div>
                <span className="shrink-0 rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">{factor.weight}%</span>
              </div>

              <div className="mt-3 space-y-2">
                {factor.options.map((option) => {
                  const selected = selectedValue === option.points

                  return (
                    <button
                      key={option.label.en}
                      type="button"
                      onClick={() => {
                        setAnswers((current) => ({ ...current, [factor.id]: option.points }))
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                        selected
                          ? 'border-[#16A34A] bg-[#F0FDF4] text-[#166534] shadow-[inset_0_0_0_1px_rgba(22,163,74,0.15)]'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <span className="pr-2 font-medium">{option.label[language]}</span>
                      <span className="shrink-0 text-[11px] font-semibold">
                        {option.points} {text.points}
                      </span>
                    </button>
                  )
                })}
              </div>

              {!hasSelection && <p className="mt-2 text-[11px] text-slate-500">{factor.quickTip[language]}</p>}
            </article>
          )
        })}
      </section>

      <section className="mt-5 rounded-2xl border border-emerald-100 bg-white p-4 shadow-[0_10px_22px_rgba(16,185,129,0.1)]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-900">{text.quickWaysToImprove}</h2>
          <button
            type="button"
            onClick={() => setAnswers(initialAnswers)}
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
          >
            <RefreshCw size={12} /> {text.reset}
          </button>
        </div>

        {recommendations.length === 0 ? (
          <p className="mt-2 text-xs text-[#166534]">{text.noRecommendations}</p>
        ) : (
          <div className="mt-3 space-y-2">
            {recommendations.map((entry) => (
              <div key={entry.factor.id} className="rounded-xl bg-[#F8FFFB] p-2.5">
                <p className="text-xs font-semibold text-slate-800">{entry.factor.title[language]}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{entry.factor.quickTip[language]}</p>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => openVendors()}
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] text-sm font-semibold text-white shadow-[0_10px_20px_rgba(22,163,74,0.26)]"
        >
          <Leaf size={16} /> {text.discoverEcoVendors}
        </button>
      </section>
    </motion.main>
  )
}
