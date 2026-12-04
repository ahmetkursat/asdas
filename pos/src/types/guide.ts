export type RouteId =
  | 'ana-sayfa'
  | 'bulasik-makinesi'
  | 'buzdolabi'
  | 'ankastre-set'
  | 'kurutma-makinesi'
  | 'televizyon'
  | 'araclar'
  | 'sozluk'
  | 'liste';

export type CategoryId =
  | 'bulasik-makinesi'
  | 'buzdolabi'
  | 'ankastre-set'
  | 'kurutma-makinesi'
  | 'televizyon';

export type PriorityLevel = 'SART' | 'OLSA_IYI' | 'GEREKSIZ';

export type PriceImpact = '₺' | '₺₺' | '₺₺₺' | 'Standart';

export interface StatMetric {
  label: string;
  value: string;
  sublabel: string;
  isDynamicCount?: 'features' | 'comparisons';
}

export interface FeatureItem {
  id: string;
  name: string;
  subGroup?: string;
  iconKey: string;
  priority: PriorityLevel;
  priceImpact: PriceImpact;
  priceNote: string;
  deltaLabel: string;
  deltaType: 'positive' | 'negative' | 'neutral';
  whatIsIt: string;
  practicalDifference: string;
  numbersExplained: string;
  whoNeedsIt: string;
  marketingTrap: string;
}

export interface ComparisonRow {
  criterion: string;
  optionA: string;
  optionB: string;
  diff: string;
  diffTone?: 'a' | 'b' | 'neutral';
}

export interface ComparisonTableData {
  id: string;
  title: string;
  optionALabel: string;
  optionBLabel: string;
  rows: ComparisonRow[];
  conclusion: string;
}

export interface BudgetTierData {
  tier: 'Ekonomik' | 'Dengeli' | 'Üst Segment';
  audience: string;
  expect: string;
  skip: string;
  typicalTrap: string;
}

export interface TechTransition {
  id: string;
  iconKey: string;
  from: string;
  to: string;
  whyItMatters: string;
}

export interface MarketingTrapItem {
  title: string;
  reason: string;
}

export interface UserProfileCard {
  profile: string;
  summary: string;
  focusSpecs: string[];
}

export interface PreBuyChecklistGroup {
  title: string;
  items: string[];
}

export interface MistakeItem {
  title: string;
  detail: string;
}

export interface ExpertTip {
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  relatedHash?: string;
  relatedLabel?: string;
}

export interface CategoryData {
  id: CategoryId;
  shortTitle: string;
  menuDescription: string;
  accentColor: string;
  accentTailwindText: string;
  accentTailwindBg: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  answerParagraph: string;
  stats: StatMetric[];
  features: FeatureItem[];
  expertTips: ExpertTip[];
  comparisons: ComparisonTableData[];
  budgetNote: string;
  budgetTiers: BudgetTierData[];
  techTransitions: TechTransition[];
  marketingTraps: MarketingTrapItem[];
  profiles: UserProfileCard[];
  preBuyChecklist: PreBuyChecklistGroup[];
  commonMistakes: MistakeItem[];
  faqs: FaqItem[];
  recommendedTools: Array<{
    toolId: string;
    title: string;
    desc: string;
    hash: string;
  }>;
}

export interface GlossaryTerm {
  term: string;
  shortDef: string;
  analogy: string;
  category: CategoryId | 'genel';
  categoryLabel: string;
}

export interface ChecklistItemData {
  id: string;
  group: string;
  text: string;
  note: string;
}
