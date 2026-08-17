import React from 'react'
import Link from 'next/link'
import { ROUTES, PLANS, RECYCLING_MATERIALS, SOCIAL_PROOF } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'
import {
  Sparkles,
  ShieldCheck,
  CalendarCheck,
  Truck,
  Recycle,
  CheckCircle2,
  Star,
  Building2,
  Users,
  ArrowRight,
  TrendingUp,
  Clock,
  MapPin,
  Heart,
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="space-y-24 pb-20">
      {/* ── HERO SECTION ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <Badge variant="brand" size="md" className="animate-fade-in">
                <Sparkles className="w-3.5 h-3.5" /> India’s Most Reliable Waste Platform
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
                Your Waste. <br className="hidden sm:inline" />
                <span className="text-gradient">Picked Up. Made Simple.</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Reliable doorstep waste collection, flexible daily subscriptions, and responsible recycling — managed effortlessly from your phone or laptop.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link href={ROUTES.requestPickup} className="w-full sm:w-auto">
                  <Button variant="primary" size="xl" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Request a Pickup
                  </Button>
                </Link>
                <Link href={ROUTES.pricing} className="w-full sm:w-auto">
                  <Button variant="secondary" size="xl" className="w-full sm:w-auto">
                    View Subscription Plans
                  </Button>
                </Link>
              </div>

              {/* Social Proof Stats */}
              <div className="pt-8 grid grid-cols-3 gap-6 border-t border-gray-200/80 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-gray-900">{SOCIAL_PROOF.customers}</div>
                  <div className="text-xs text-gray-500 font-medium">Active Households</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-brand-600 flex items-center gap-1">
                    {SOCIAL_PROOF.rating} <Star className="w-4 h-4 fill-current" />
                  </div>
                  <div className="text-xs text-gray-500 font-medium">Customer Rating</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-gray-900">{SOCIAL_PROOF.recycled}</div>
                  <div className="text-xs text-gray-500 font-medium">Waste Recycled</div>
                </div>
              </div>
            </div>

            {/* Right Hero Image / Mock Interface */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Background decorative green glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-300 to-brand-500 rounded-3xl blur-2xl opacity-30 animate-pulse-green" />

                <Card className="relative bg-white/90 backdrop-blur-xl border-gray-100 p-6 shadow-2xl space-y-6">
                  {/* Mock Pickup Live Card */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xl">
                        🚛
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-brand-600 uppercase tracking-wider">Today's Pickup</div>
                        <div className="text-base font-bold text-gray-900">Scheduled for 8:30 AM</div>
                      </div>
                    </div>
                    <Badge variant="success">On The Way</Badge>
                  </div>

                  {/* Collector Info */}
                  <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-sm">
                        RK
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">Ramesh Kumar</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          Verified Collector · <Star className="w-3 h-3 text-amber-400 fill-current" /> 4.9
                        </div>
                      </div>
                    </div>
                    <Link href={ROUTES.tracking}>
                      <Button variant="outline" size="sm">
                        Track Live
                      </Button>
                    </Link>
                  </div>

                  {/* Daily Subscription Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-600">Monthly Pickup Progress</span>
                      <span className="text-brand-600 font-bold">27 / 30 Pickups</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500 rounded-full w-[90%]" />
                    </div>
                  </div>

                  {/* Quick Action Badges */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-brand-50 border border-brand-100 text-center">
                      <span className="block text-xl">♻️</span>
                      <span className="text-xs font-bold text-brand-800">Recycle & Earn</span>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-center">
                      <span className="block text-xl">📅</span>
                      <span className="text-xs font-bold text-blue-800">Daily Plan</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="brand">Simple 4-Step Process</Badge>
          <h2 className="section-title">How [BRAND NAME] Works</h2>
          <p className="section-desc">Clean, hassle-free doorstep waste pickup in less than 60 seconds.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Choose Service',
              desc: 'Select Daily Subscription or On-Demand One-Time Pickup for any waste type.',
              icon: <CalendarCheck className="w-6 h-6 text-brand-600" />,
            },
            {
              step: '02',
              title: 'Schedule Time',
              desc: 'Pick your preferred doorstep time slot (morning, afternoon, or evening).',
              icon: <Clock className="w-6 h-6 text-brand-600" />,
            },
            {
              step: '03',
              title: 'We Collect',
              desc: 'A verified, uniform-wearing professional arrives right at your door.',
              icon: <Truck className="w-6 h-6 text-brand-600" />,
            },
            {
              step: '04',
              title: 'Responsibly Handled',
              desc: 'Waste is segregated and processed through certified recycling partners.',
              icon: <Recycle className="w-6 h-6 text-brand-600" />,
            },
          ].map((item, idx) => (
            <Card key={idx} className="relative group hover:border-brand-300 transition-all">
              <div className="text-4xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors mb-4">
                {item.step}
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── DAILY COLLECTION FEATURED ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand-900 via-gray-900 to-brand-950 rounded-3xl p-8 lg:p-14 text-white overflow-hidden relative shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <Badge variant="brand" className="bg-brand-500/20 text-brand-300 border-brand-500/30">
                Most Popular Feature
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Daily Household Garbage Collection
              </h2>
              <p className="text-gray-300 text-base lg:text-lg leading-relaxed">
                Never worry about doorstep waste disposal again. A assigned collector visits your doorstep daily at your preferred time window.
              </p>
              <ul className="space-y-3 text-sm text-gray-200">
                {['Daily pickup from your doorstep', 'Pause or resume anytime in 1-tap', 'Track completion calendar', 'Dedicated verified collector'].map(
                  (feat, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  )
                )}
              </ul>
              <div className="pt-4">
                <Link href={ROUTES.dailyCollection}>
                  <Button variant="primary" size="lg">
                    Explore Daily Plans
                  </Button>
                </Link>
              </div>
            </div>

            {/* Interactive Calendar Preview */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between text-sm font-bold border-b border-white/10 pb-3">
                <span>August 2024 Pickup Tracker</span>
                <span className="text-brand-400">93% Completion</span>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={i} className="text-gray-400">{d}</span>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                  const isCompleted = day <= 15
                  const isToday = day === 16
                  return (
                    <div
                      key={day}
                      className={`h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isToday
                          ? 'bg-brand-500 text-white ring-2 ring-white'
                          : isCompleted
                          ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                          : 'bg-white/5 text-gray-400'
                      }`}
                    >
                      {day}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RECYCLING SECTION ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="brand">Give Recyclables A Second Life</Badge>
          <h2 className="section-title">Sell Your Recyclable Scrap</h2>
          <p className="section-desc">We weigh at your doorstep and pay indicative market rates instantly.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {RECYCLING_MATERIALS.map(mat => (
            <Card key={mat.id} className="text-center p-5 hover:border-brand-400 transition-all card-hover">
              <span className="text-4xl block mb-2">{mat.icon}</span>
              <h4 className="font-bold text-gray-900 text-base">{mat.name}</h4>
              <div className="text-xs text-gray-500 mt-1">Indicative Price</div>
              <div className="text-lg font-extrabold text-brand-600 mt-0.5">₹{mat.price} <span className="text-xs font-medium text-gray-500">/{mat.unit}</span></div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href={ROUTES.recycling}>
            <Button variant="secondary" size="lg">
              Sell Recyclables Now
            </Button>
          </Link>
        </div>
      </section>

      {/* ── PRICING SECTION ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="brand">Simple Transparent Pricing</Badge>
          <h2 className="section-title">Choose Your Subscription Plan</h2>
          <p className="section-desc">No hidden charges. Upgrade, downgrade, or cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map(plan => (
            <Card
              key={plan.id}
              className={`relative flex flex-col justify-between p-8 transition-all ${
                plan.isPopular ? 'border-2 border-brand-500 shadow-xl scale-[1.02]' : ''
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{plan.description}</p>

                <div className="mt-6 mb-6">
                  <span className="text-4xl font-extrabold text-gray-900">₹{plan.price}</span>
                  <span className="text-gray-500 text-sm font-medium"> / month</span>
                </div>

                <ul className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-6">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link href={ROUTES.login}>
                  <Button variant={plan.isPopular ? 'primary' : 'secondary'} className="w-full">
                    Subscribe Now
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-600 rounded-3xl p-10 md:p-16 text-center text-white space-y-6 shadow-green-lg">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Ready for a cleaner doorstep?</h2>
          <p className="text-brand-100 max-w-xl mx-auto text-base md:text-lg">
            Join thousands of satisfied households who rely on [BRAND NAME] for daily garbage pickup and recycling.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link href={ROUTES.requestPickup}>
              <Button size="xl" className="bg-white text-brand-900 hover:bg-gray-100 w-full sm:w-auto">
                Request Pickup Now
              </Button>
            </Link>
            <Link href={ROUTES.register}>
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-brand-700 w-full sm:w-auto">
                Create Free Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
