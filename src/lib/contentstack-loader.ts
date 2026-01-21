/**
 * Contentstack Content Loader
 * 
 * This utility provides a unified interface for loading content.
 * Currently uses local JSON files, but designed to easily switch to Contentstack API.
 * 
 * INTEGRATION GUIDE:
 * ===================
 * 
 * 1. Install Contentstack SDK:
 *    npm install contentstack
 * 
 * 2. Create environment variables:
 *    NEXT_PUBLIC_CONTENTSTACK_API_KEY=your_api_key
 *    NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token
 *    NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT=production
 *    NEXT_PUBLIC_CONTENTSTACK_REGION=us (or eu, azure-na, azure-eu)
 * 
 * 3. Uncomment the Contentstack initialization below
 * 
 * 4. Create Content Types in Contentstack matching types.ts schemas:
 *    - site_config
 *    - hero_section
 *    - features_section
 *    - dxp_showcase
 *    - marketplace_section
 *    - integrations_section
 *    - testimonials_section
 *    - pricing_section
 *    - cta_section
 *    - footer
 * 
 * 5. Replace the getContent functions with Contentstack queries
 */

// ============================================
// CONTENTSTACK SDK INITIALIZATION (Uncomment when ready)
// ============================================

// import Contentstack from 'contentstack'
// 
// const stack = Contentstack.Stack({
//   api_key: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY!,
//   delivery_token: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN!,
//   environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT!,
//   region: process.env.NEXT_PUBLIC_CONTENTSTACK_REGION === 'eu' 
//     ? Contentstack.Region.EU 
//     : Contentstack.Region.US,
// })

// ============================================
// CONTENT TYPES ENUM
// ============================================

export enum ContentType {
  SITE_CONFIG = 'site_config',
  HERO = 'hero_section',
  FEATURES = 'features_section',
  DXP_SHOWCASE = 'dxp_showcase',
  MARKETPLACE = 'marketplace_section',
  INTEGRATIONS = 'integrations_section',
  TESTIMONIALS = 'testimonials_section',
  PRICING = 'pricing_section',
  CTA = 'cta_section',
  FOOTER = 'footer',
}

// ============================================
// CONTENT LOADER FUNCTIONS
// ============================================

import {
  siteConfig,
  heroContent,
  featuresContent,
  dxpShowcaseContent,
  marketplaceContent,
  integrationsContent,
  testimonialsContent,
  pricingContent,
  ctaContent,
  footerContent,
  homePageContent,
} from '@/content'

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
} from '@/content/types'

/**
 * Get site configuration
 * 
 * Contentstack equivalent:
 * const entry = await stack.contentType('site_config').entry('entry_uid').fetch()
 */
export async function getSiteConfig(): Promise<SiteConfig> {
  // When using Contentstack:
  // const entry = await stack.contentType(ContentType.SITE_CONFIG).entry().query().findOne()
  // return entry as SiteConfig
  
  return siteConfig
}

/**
 * Get hero section content
 */
export async function getHeroContent(): Promise<HeroContent> {
  // const entry = await stack.contentType(ContentType.HERO).entry().query().findOne()
  // return entry as HeroContent
  
  return heroContent
}

/**
 * Get features section content
 */
export async function getFeaturesContent(): Promise<FeaturesContent> {
  return featuresContent
}

/**
 * Get DXP showcase content
 */
export async function getDXPShowcaseContent(): Promise<DXPShowcaseContent> {
  return dxpShowcaseContent
}

/**
 * Get marketplace content
 */
export async function getMarketplaceContent(): Promise<MarketplaceContent> {
  return marketplaceContent
}

/**
 * Get integrations content
 */
export async function getIntegrationsContent(): Promise<IntegrationsContent> {
  return integrationsContent
}

/**
 * Get testimonials content
 */
export async function getTestimonialsContent(): Promise<TestimonialsContent> {
  return testimonialsContent
}

/**
 * Get pricing content
 */
export async function getPricingContent(): Promise<PricingContent> {
  return pricingContent
}

/**
 * Get CTA section content
 */
export async function getCTAContent(): Promise<CTAContent> {
  return ctaContent
}

/**
 * Get footer content
 */
export async function getFooterContent(): Promise<FooterContent> {
  return footerContent
}

/**
 * Get all home page content in one call
 * Useful for static generation with getStaticProps
 */
export async function getHomePageContent(): Promise<HomePageContent> {
  // When using Contentstack, you might want to fetch all content in parallel:
  // const [hero, features, ...] = await Promise.all([
  //   getHeroContent(),
  //   getFeaturesContent(),
  //   ...
  // ])
  
  return homePageContent
}

// ============================================
// HELPER UTILITIES
// ============================================

/**
 * Icon name to component mapper
 * Used to convert string icon names from CMS to actual components
 */
export function getIconComponent(iconName: string) {
  // This will be used in components to map string icon names to Lucide components
  // Import dynamically or use a lookup table in the component
  return iconName
}

/**
 * Preview mode helper for Contentstack Live Preview
 */
export function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false
  return window.location.search.includes('live_preview')
}

// ============================================
// CONTENTSTACK LIVE PREVIEW (For later integration)
// ============================================

// import ContentstackLivePreview from '@contentstack/live-preview-utils'
//
// export function initLivePreview() {
//   ContentstackLivePreview.init({
//     stackDetails: {
//       apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY!,
//     },
//     clientUrlParams: {
//       host: process.env.NEXT_PUBLIC_CONTENTSTACK_HOST || 'app.contentstack.com',
//     },
//     ssr: false,
//   })
// }
//
// export function onEntryChange(callback: () => void) {
//   return ContentstackLivePreview.onEntryChange(callback)
// }
