/**
 * Icon library usage examples for React / Next.js
 * Copy-paste ready patterns for each library in this repo.
 */

// ─────────────────────────────────────────────
// 1. LUCIDE — General UI icons (recommended default)
//    npm install lucide-react
// ─────────────────────────────────────────────
import {
  Home, Search, User, Menu, Settings, Bell, Heart, Star,
  ArrowRight, ChevronRight, X, Plus, Trash2, Eye, EyeOff,
  Download, Upload, Share2, ExternalLink, Mail, Phone,
  MapPin, Calendar, Clock, Lock, AlertTriangle, Info,
  Filter, Grid, List, Image, Camera, Moon, Sun,
  Bookmark, Tag, Folder, FileText, Send, MessageCircle,
  Globe, LogIn, LogOut, Users, ShoppingCart, CreditCard,
  RefreshCw, Copy, Check, Edit, Link,
} from 'lucide-react'

export function LucideExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      {/* Basic */}
      <Home size={24} />
      <Search size={24} />
      <User size={24} />

      {/* With color (Tailwind) */}
      <Bell size={24} className="text-blue-500" />
      <Heart size={24} className="text-red-500" />
      <Star size={24} className="text-yellow-400" />

      {/* Lighter stroke */}
      <Settings size={24} strokeWidth={1.5} className="text-gray-600" />
      <Menu size={24} strokeWidth={1.5} />

      {/* Button with icon */}
      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
        <Plus size={16} />
        Add Item
      </button>

      {/* Icon-only button */}
      <button aria-label="Delete" className="p-2 hover:bg-red-50 rounded-lg">
        <Trash2 size={20} className="text-red-500" />
      </button>

      {/* With badge */}
      <div className="relative">
        <Bell size={24} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
      </div>
    </div>
  )
}


// ─────────────────────────────────────────────
// 2. TABLER ICONS — 5000+ icons
//    npm install @tabler/icons-react
//    Naming: "Icon" + PascalCase → home = IconHome, brand-github = IconBrandGithub
// ─────────────────────────────────────────────
import {
  IconHome, IconSearch, IconUser, IconMenu2, IconSettings,
  IconBell, IconHeart, IconStar, IconTrash, IconEdit,
  IconDownload, IconUpload, IconShare, IconLink, IconMail,
  IconPhone, IconMapPin, IconCalendar, IconClock, IconLock,
  IconAlertTriangle, IconInfoCircle, IconFilter, IconGrid,
  IconList, IconPhoto, IconCamera, IconMoon, IconSun,
  IconBookmark, IconTag, IconFolder, IconFileText, IconSend,
  IconMessageCircle, IconWorld, IconLogin, IconLogout,
  IconUsers, IconShoppingCart, IconCreditCard, IconRefresh,
  IconCopy, IconCheck, IconBrandGithub, IconBrandTwitter,
  IconBrandReact, IconBrandNextjs, IconBrandTailwind,
} from '@tabler/icons-react'

export function TablerExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <IconHome size={24} stroke={1.5} />
      <IconSearch size={24} stroke={1.5} />
      <IconBrandGithub size={24} stroke={1.5} />
      <IconBrandTwitter size={24} stroke={1.5} className="text-sky-500" />
      <IconBrandReact size={24} stroke={1.5} className="text-cyan-400" />
      <IconBrandNextjs size={24} stroke={1.5} />
      <IconBrandTailwind size={24} stroke={1.5} className="text-teal-500" />

      <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
        <IconDownload size={16} stroke={1.5} />
        Export
      </button>
    </div>
  )
}


// ─────────────────────────────────────────────
// 3. HEROICONS — Tailwind CSS team icons
//    npm install heroicons
//    Naming: PascalCase + "Icon" → home = HomeIcon, magnifying-glass = MagnifyingGlassIcon
//    Sizes: /24/outline  /24/solid  /20/solid  /16/solid
// ─────────────────────────────────────────────
import { HomeIcon, MagnifyingGlassIcon, UserIcon, BellIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeSolid, StarIcon } from '@heroicons/react/24/solid'
import { MagnifyingGlassIcon as MagnifyingGlass20 } from '@heroicons/react/20/solid'

export function HeroiconExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      {/* Outline (24px) */}
      <HomeIcon className="w-6 h-6 text-gray-600" />
      <MagnifyingGlassIcon className="w-6 h-6 text-gray-400" />
      <UserIcon className="w-6 h-6" />
      <BellIcon className="w-6 h-6 text-blue-500" />

      {/* Solid */}
      <HomeSolid className="w-6 h-6 text-indigo-600" />
      <StarIcon className="w-6 h-6 text-yellow-400" />

      {/* 20px (button/form context) */}
      <MagnifyingGlass20 className="w-5 h-5 text-gray-500" />

      {/* Search input */}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        <input className="pl-10 pr-4 py-2 border rounded-lg" placeholder="Search..." />
      </div>
    </div>
  )
}


// ─────────────────────────────────────────────
// 4. SIMPLE ICONS — Brand logos
//    npm install simple-icons
//    Each icon: { title, slug, hex, path }
// ─────────────────────────────────────────────
import { siGithub, siVercel, siReact, siNextdotjs, siDocker, siAws, siStripe } from 'simple-icons'

interface BrandIconProps {
  icon: { hex: string; path: string; title: string }
  size?: number
  color?: string
  className?: string
}

function BrandIcon({ icon, size = 24, color, className }: BrandIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color ?? `#${icon.hex}`}
      className={className}
      aria-label={icon.title}
      dangerouslySetInnerHTML={{ __html: icon.path }}
    />
  )
}

export function SimpleIconExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4 items-center">
      <BrandIcon icon={siGithub} size={32} />
      <BrandIcon icon={siVercel} size={32} />
      <BrandIcon icon={siReact} size={32} color="#61DAFB" />
      <BrandIcon icon={siNextdotjs} size={32} />
      <BrandIcon icon={siDocker} size={32} color="#2496ED" />
      <BrandIcon icon={siAws} size={32} color="#FF9900" />
      <BrandIcon icon={siStripe} size={32} color="#635BFF" />

      {/* Dark mode - white icons */}
      <div className="flex gap-4 p-4 bg-gray-900 rounded-lg">
        <BrandIcon icon={siGithub} size={24} color="white" />
        <BrandIcon icon={siVercel} size={24} color="white" />
        <BrandIcon icon={siNextdotjs} size={24} color="white" />
      </div>
    </div>
  )
}


// ─────────────────────────────────────────────
// 5. GILBARBARA LOGOS — Colored tech logos
//    npm install @gilbarbara/logos-react
// ─────────────────────────────────────────────
import { Logo } from '@gilbarbara/logos-react'

export function GilbarbaraExamples() {
  return (
    <div className="flex flex-wrap gap-6 p-4 items-center">
      <Logo name="react" height={40} />
      <Logo name="nextjs" height={32} />
      <Logo name="tailwindcss" height={32} />
      <Logo name="typescript" height={40} />
      <Logo name="nodejs" height={40} />
      <Logo name="docker" height={40} />
      <Logo name="postgresql" height={40} />
      <Logo name="vercel" height={32} />
      <Logo name="aws" height={40} />
      <Logo name="figma" height={40} />
    </div>
  )
}


// ─────────────────────────────────────────────
// 6. REMIX ICONS — via CSS class in React
//    npm install remixicon
//    All icons: ri-{name}-line or ri-{name}-fill
// ─────────────────────────────────────────────
import 'remixicon/fonts/remixicon.css'

export function RemixIconExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4 items-center text-2xl">
      <i className="ri-home-line" />
      <i className="ri-search-line" />
      <i className="ri-user-line" />
      <i className="ri-heart-fill" style={{ color: 'red' }} />
      <i className="ri-star-fill" style={{ color: '#f59e0b' }} />
      <i className="ri-github-fill" />
      <i className="ri-twitter-fill" style={{ color: '#1da1f2' }} />

      <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-base">
        <i className="ri-send-plane-line text-lg" />
        Send
      </button>
    </div>
  )
}


// ─────────────────────────────────────────────
// 7. BOOTSTRAP ICONS — via CSS class in React
//    npm install bootstrap-icons
// ─────────────────────────────────────────────
import 'bootstrap-icons/font/bootstrap-icons.css'

export function BootstrapIconExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4 items-center">
      <i className="bi bi-house" style={{ fontSize: '1.5rem' }} />
      <i className="bi bi-search" style={{ fontSize: '1.5rem', color: '#6c757d' }} />
      <i className="bi bi-heart-fill" style={{ fontSize: '1.5rem', color: '#dc3545' }} />
      <i className="bi bi-star-fill" style={{ fontSize: '1.5rem', color: '#ffc107' }} />
      <i className="bi bi-github" style={{ fontSize: '1.5rem' }} />
      <i className="bi bi-person-circle" style={{ fontSize: '1.5rem', color: '#0d6efd' }} />
    </div>
  )
}


// ─────────────────────────────────────────────
// 8. FEATHER ICONS — minimal line icons (legacy / HTML)
//    npm install react-feather  (React wrapper)
// ─────────────────────────────────────────────
import { Home as FeatherHome, Search as FeatherSearch, User as FeatherUser } from 'react-feather'

export function FeatherExamples() {
  return (
    <div className="flex flex-wrap gap-4 p-4 items-center">
      <FeatherHome size={24} color="#374151" />
      <FeatherSearch size={24} strokeWidth={1.5} />
      <FeatherUser size={24} />
    </div>
  )
}


// ─────────────────────────────────────────────
// SIZES REFERENCE
// ─────────────────────────────────────────────
export function SizeReference() {
  return (
    <div className="flex items-end gap-4 p-4">
      <Home size={14} />  {/* inline text / badge */}
      <Home size={16} />  {/* small UI element */}
      <Home size={20} />  {/* button icon */}
      <Home size={24} />  {/* general UI (default) */}
      <Home size={32} />  {/* feature icon */}
      <Home size={40} />  {/* section header */}
      <Home size={48} />  {/* hero / illustration */}
    </div>
  )
}
