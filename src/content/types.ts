/**
 * Content Types - These will map directly to Contentstack Content Types
 * When integrating with Contentstack, these interfaces will match the content type schemas
 */

// ============================================
// GLOBAL / SITE CONFIG
// ============================================

export interface SiteConfig {
  site_name: string
  logo_text: string
  logo_highlight: string
  navigation: NavItem[]
  cta_buttons: {
    login_text: string
    primary_cta: string
  }
}

export interface NavItem {
  label: string
  href: string
  submenu?: SubMenuItem[]
}

export interface SubMenuItem {
  label: string
  href: string
  icon: string // Icon name from lucide-react
  description: string
}

// ============================================
// HERO SECTION
// ============================================

export interface HeroContent {
  badge: {
    icon: string
    text: string
  }
  headline: {
    line1: string
    line2: string
    line3: string
  }
  subtitle: string
  primary_cta: {
    text: string
    href: string
  }
  secondary_cta: {
    text: string
    href: string
  }
  stats: HeroStat[]
  trusted_by: {
    label: string
    brands: string[]
  }
}

export interface HeroStat {
  value: string
  label: string
  icon: string
}

// ============================================
// FEATURES SECTION
// ============================================

export interface FeaturesContent {
  section_badge: string
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  features: FeatureItem[]
  additional_features: AdditionalFeature[]
}

export interface FeatureItem {
  icon: string
  title: string
  description: string
  color: string
  icon_bg: string
  icon_color: string
}

export interface AdditionalFeature {
  icon: string
  label: string
  description: string
}

// ============================================
// DXP SHOWCASE SECTION
// ============================================

export interface DXPShowcaseContent {
  section_badge: string
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  tabs: DXPTab[]
}

export interface DXPTab {
  id: string
  label: string
  icon: string
  title: string
  description: string
  features: string[]
  code_example: string
  code_language: string
  color: string
}

// ============================================
// MARKETPLACE SECTION
// ============================================

export interface MarketplaceContent {
  section_badge: string
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  cta: {
    text: string
    href: string
  }
  categories: string[]
  apps: MarketplaceApp[]
  content_models: {
    title: string
    subtitle: string
    description: string
    tags: string[]
  }
  starters: {
    title: string
    subtitle: string
    description: string
    tags: string[]
  }
}

export interface MarketplaceApp {
  name: string
  category: string
  description: string
  icon: string
  rating: number
  installs: string
  verified: boolean
  color: string
}

// ============================================
// INTEGRATIONS BANNER
// ============================================

export interface IntegrationsContent {
  header_text: string
  integrations: Integration[]
  footer_stat: {
    value: string
    text: string
  }
}

export interface Integration {
  name: string
  logo: string // emoji or icon name
}

// ============================================
// TESTIMONIALS SECTION
// ============================================

export interface TestimonialsContent {
  section_badge: string
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  stats: TestimonialStat[]
  testimonials: Testimonial[]
}

export interface TestimonialStat {
  value: string
  label: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  avatar: string
  rating: number
}

// ============================================
// PRICING SECTION
// ============================================

export interface PricingContent {
  section_badge: string
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  billing_toggle: {
    monthly: string
    annual: string
    annual_discount: string
  }
  plans: PricingPlan[]
  footer_note: string
}

export interface PricingPlan {
  name: string
  description: string
  price_monthly: string
  price_annual: string
  period: string
  features: string[]
  cta: string
  highlighted: boolean
  icon: string
}

// ============================================
// CTA SECTION
// ============================================

export interface CTAContent {
  badge: {
    icon: string
    text: string
  }
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  primary_cta: {
    text: string
    href: string
  }
  secondary_cta: {
    text: string
    href: string
  }
  benefits: CTABenefit[]
}

export interface CTABenefit {
  icon: string
  text: string
}

// ============================================
// FOOTER
// ============================================

export interface FooterContent {
  brand: {
    description: string
    email: string
    location: string
  }
  social_links: SocialLink[]
  link_columns: FooterLinkColumn[]
  newsletter: {
    title: string
    subtitle: string
    placeholder: string
    button_text: string
  }
  bottom_bar: {
    copyright: string
    links: string[]
  }
}

export interface SocialLink {
  icon: string
  href: string
  label: string
}

export interface FooterLinkColumn {
  title: string
  links: FooterLink[]
}

export interface FooterLink {
  label: string
  href: string
}

// ============================================
// PAGE CONTENT (combines all sections)
// ============================================

export interface HomePageContent {
  hero: HeroContent
  features: FeaturesContent
  dxp_showcase: DXPShowcaseContent
  marketplace: MarketplaceContent
  integrations: IntegrationsContent
  testimonials: TestimonialsContent
  pricing: PricingContent
  cta: CTAContent
}
