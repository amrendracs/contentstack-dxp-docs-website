/**
 * Icon Mapper Utility
 * 
 * Maps string icon names from CMS content to Lucide React components.
 * This allows icon names to be stored as strings in the CMS.
 */

import {
  Layers,
  Sparkles,
  Zap,
  Globe,
  Users,
  Lock,
  Cpu,
  Code2,
  Palette,
  CloudCog,
  RefreshCw,
  BarChart3,
  Shield,
  Layout,
  Paintbrush,
  Rocket,
  ShoppingCart,
  Search,
  FileCode,
  Database,
  MessageSquare,
  BarChart,
  Video,
  CheckCircle,
  ArrowRight,
  Play,
  Quote,
  Star,
  Download,
  ExternalLink,
  Clock,
  Building2,
  Check,
  Github,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Terminal,
  BookOpen,
  type LucideIcon,
} from 'lucide-react'

// Icon name to component mapping
const iconMap: Record<string, LucideIcon> = {
  // Platform & Features
  Layers,
  Sparkles,
  Zap,
  Globe,
  Users,
  Lock,
  Cpu,
  Code2,
  Palette,
  CloudCog,
  RefreshCw,
  BarChart3,
  Shield,
  Layout,
  Paintbrush,
  Rocket,
  
  // Marketplace
  ShoppingCart,
  Search,
  FileCode,
  Database,
  MessageSquare,
  BarChart,
  Video,
  
  // UI Elements
  CheckCircle,
  ArrowRight,
  Play,
  Quote,
  Star,
  Download,
  ExternalLink,
  Clock,
  Building2,
  Check,
  
  // Social & Navigation
  Github,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Terminal,
  BookOpen,
}

/**
 * Get a Lucide icon component by name
 * @param name - The name of the icon (e.g., "Sparkles", "Zap")
 * @returns The Lucide icon component or a fallback
 */
export function getIcon(name: string): LucideIcon {
  return iconMap[name] || Sparkles // Default to Sparkles if not found
}

/**
 * Render an icon component with props
 * @param name - The name of the icon
 * @param props - Props to pass to the icon component
 */
export function renderIcon(name: string, props?: React.ComponentProps<LucideIcon>) {
  const Icon = getIcon(name)
  return <Icon {...props} />
}

// Export individual icons for direct use
export {
  Layers,
  Sparkles,
  Zap,
  Globe,
  Users,
  Lock,
  Cpu,
  Code2,
  Palette,
  CloudCog,
  RefreshCw,
  BarChart3,
  Shield,
  Layout,
  Paintbrush,
  Rocket,
  ShoppingCart,
  Search,
  FileCode,
  Database,
  MessageSquare,
  BarChart,
  Video,
  CheckCircle,
  ArrowRight,
  Play,
  Quote,
  Star,
  Download,
  ExternalLink,
  Clock,
  Building2,
  Check,
  Github,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Terminal,
  BookOpen,
}
