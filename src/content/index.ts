/**
 * Content Index - Central export for all content
 * 
 * Currently loads from JSON files.
 * When integrating with Contentstack:
 * 1. Create content types matching the schemas in types.ts
 * 2. Replace JSON imports with Contentstack API calls
 * 3. Use the contentstack-loader.ts utility for data fetching
 */

// Import JSON content
import siteConfigData from './site-config.json'
import heroData from './hero.json'
import featuresData from './features.json'
import dxpShowcaseData from './dxp-showcase.json'
import marketplaceData from './marketplace.json'
import integrationsData from './integrations.json'
import testimonialsData from './testimonials.json'
import pricingData from './pricing.json'
import ctaData from './cta.json'
import footerData from './footer.json'

// Import types
import type {
  SiteConfig,
  HeroContent,
  FeaturesContent,
  DXPShowcaseContent,
  MarketplaceContent,
  IntegrationsContent,
  TestimonialsContent,
  PricingContent,
  CTAContent,
  FooterContent,
  HomePageContent,
} from './types'

// Export typed content
export const siteConfig: SiteConfig = siteConfigData as SiteConfig
export const heroContent: HeroContent = heroData as HeroContent
export const featuresContent: FeaturesContent = featuresData as FeaturesContent
export const dxpShowcaseContent: DXPShowcaseContent = dxpShowcaseData as DXPShowcaseContent
export const marketplaceContent: MarketplaceContent = marketplaceData as MarketplaceContent
export const integrationsContent: IntegrationsContent = integrationsData as IntegrationsContent
export const testimonialsContent: TestimonialsContent = testimonialsData as TestimonialsContent
export const pricingContent: PricingContent = pricingData as PricingContent
export const ctaContent: CTAContent = ctaData as CTAContent
export const footerContent: FooterContent = footerData as FooterContent

// Export combined home page content
export const homePageContent: HomePageContent = {
  hero: heroContent,
  features: featuresContent,
  dxp_showcase: dxpShowcaseContent,
  marketplace: marketplaceContent,
  integrations: integrationsContent,
  testimonials: testimonialsContent,
  pricing: pricingContent,
  cta: ctaContent,
}

// Re-export types
export type {
  SiteConfig,
  HeroContent,
  FeaturesContent,
  DXPShowcaseContent,
  MarketplaceContent,
  IntegrationsContent,
  TestimonialsContent,
  PricingContent,
  CTAContent,
  FooterContent,
  HomePageContent,
}
