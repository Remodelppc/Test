import React, { useState } from 'react';
import { Phone, CheckCircle, TrendingUp, Target, Zap, Users, ArrowRight, Star } from 'lucide-react';

export default function RemodelPPCWireframe() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">Remodel PPC</div>
          <div className="flex items-center gap-6">
            <a href="#case-studies" className="text-gray-600 hover:text-gray-900">Case Studies</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900">How It Works</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
            <a href="tel:9517750050" className="flex items-center gap-2 text-blue-600 font-semibold">
              <Phone size={18} />
              (951) 775-0050
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Optimizations 1, 2, 10 */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            {/* Urgency Badge - Optimization 10 */}
            <div className="inline-block bg-yellow-400 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              ⚡ Limited to 3 New Clients This Quarter • 2 Spots Remaining
            </div>
            
            {/* Optimized Headline - Optimization 1 */}
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Generate $2M+ in Kitchen Remodeling Projects from $70K in Ad Spend
            </h1>
            
            <p className="text-xl mb-4 text-blue-100">
              Performance PPC that turns homeowner intent into scheduled consultations for Kitchens, Baths & ADUs in Los Angeles & Orange County
            </p>
            
            <p className="text-lg mb-8 text-blue-200">
              Stop guessing. Start booking $30K+ remodels on demand — with exclusive leads, your brand, your reviews.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Primary CTA - Optimization 2, 8 */}
              <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition flex items-center justify-center gap-2">
                Book Your Free Revenue Audit
                <ArrowRight size={20} />
              </button>
              
              {/* Secondary CTA - Optimization 12 */}
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition flex items-center justify-center gap-2">
                <Phone size={20} />
                Call (951) 775-0050
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 text-sm text-blue-200">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} />
                <span>No Retainers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} />
                <span>No Profit = No Fee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} />
                <span>$2M+ Proven System</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Banner - Optimization 3 */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">$8M+</div>
              <div className="text-sm text-gray-600">Projects Generated</div>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <div className="text-3xl font-bold text-blue-600">12</div>
              <div className="text-sm text-gray-600">Active Remodelers</div>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <div className="text-3xl font-bold text-blue-600">$39</div>
              <div className="text-sm text-gray-600">Avg Cost Per Lead</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ads Shouldn't Feel Like a Gamble</h2>
          <p className="text-xl text-gray-600 mb-8">
            If you've spent money on SEO, Google Ads, or Facebook Leads—and still feel like you're guessing—you're not alone. Most remodelers waste thousands on tire-kickers and unqualified leads.
          </p>
        </div>
      </section>

      {/* Case Studies Section - Optimization 3 */}
      <section id="case-studies" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Real Remodelers. Real Revenue.</h2>
            <p className="text-xl text-gray-600">LA & OC contractors generating predictable project pipelines</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Case Study 1 - Updated with LA/OC focus */}
            <div className="bg-blue-50 rounded-lg p-8 border-2 border-blue-200">
              <div className="mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  OC
                </div>
                <h3 className="text-xl font-bold mb-2">Orange County Kitchen Specialist</h3>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FCD34D" stroke="#FCD34D" />
                  ))}
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-blue-200 pb-2">
                  <span className="text-gray-600">Ad Spend:</span>
                  <span className="font-bold">$70,000</span>
                </div>
                <div className="flex justify-between border-b border-blue-200 pb-2">
                  <span className="text-gray-600">Revenue Generated:</span>
                  <span className="font-bold text-green-600">$2,100,000</span>
                </div>
                <div className="flex justify-between border-b border-blue-200 pb-2">
                  <span className="text-gray-600">Avg CPL:</span>
                  <span className="font-bold">$39</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Project Range:</span>
                  <span className="font-bold">$15K–$80K</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-blue-200">
                <p className="text-sm italic text-gray-700">"We used to hope for leads. Now we plan revenue months in advance."</p>
                <p className="text-xs text-gray-500 mt-2">— Mike R., Owner</p>
              </div>
            </div>

            {/* Case Study 2 - NEW LA Focus */}
            <div className="bg-green-50 rounded-lg p-8 border-2 border-green-200">
              <div className="mb-4">
                <div className="w-16 h-16 bg-green-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  LA
                </div>
                <h3 className="text-xl font-bold mb-2">Los Angeles Bath & Kitchen Remodeler</h3>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FCD34D" stroke="#FCD34D" />
                  ))}
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-600">Ad Spend:</span>
                  <span className="font-bold">$45,000</span>
                </div>
                <div className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-600">Revenue Generated:</span>
                  <span className="font-bold text-green-600">$1,350,000</span>
                </div>
                <div className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-600">Avg CPL:</span>
                  <span className="font-bold">$42</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Project Range:</span>
                  <span className="font-bold">$25K–$95K</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-green-200">
                <p className="text-sm italic text-gray-700">"Finally, a marketing partner that actually understands high-end remodeling."</p>
                <p className="text-xs text-gray-500 mt-2">— Jennifer K., VP Sales</p>
              </div>
            </div>

            {/* Case Study 3 - NEW ADU Focus */}
            <div className="bg-purple-50 rounded-lg p-8 border-2 border-purple-200">
              <div className="mb-4">
                <div className="w-16 h-16 bg-purple-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                  ADU
                </div>
                <h3 className="text-xl font-bold mb-2">OC ADU Design-Build Firm</h3>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FCD34D" stroke="#FCD34D" />
                  ))}
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-purple-200 pb-2">
                  <span className="text-gray-600">Ad Spend:</span>
                  <span className="font-bold">$32,000</span>
                </div>
                <div className="flex justify-between border-b border-purple-200 pb-2">
                  <span className="text-gray-600">Revenue Generated:</span>
                  <span className="font-bold text-green-600">$890,000</span>
                </div>
                <div className="flex justify-between border-b border-purple-200 pb-2">
                  <span className="text-gray-600">Avg CPL:</span>
                  <span className="font-bold">$51</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Project Range:</span>
                  <span className="font-bold">$120K–$280K</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-purple-200">
                <p className="text-sm italic text-gray-700">"We 3x'd our ADU pipeline in 6 months. Game changer."</p>
                <p className="text-xs text-gray-500 mt-2">— David L., Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Optimization 4 */}
      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">The Remodel Revenue Engine™</h2>
            <p className="text-xl text-gray-600">A proven 4-step system built from $2M+ in tested ad data</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 - Simplified Language */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Find Ready Homeowners</h3>
              <p className="text-gray-600 text-sm mb-4">
                We identify the exact zip codes and search terms where homeowners are actively looking for kitchen, bath, and ADU remodels in LA & OC.
              </p>
              <div className="text-xs text-blue-600 font-semibold">Previously: Demand Mapping™</div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Create Irresistible Offers</h3>
              <p className="text-gray-600 text-sm mb-4">
                We craft compelling offers that attract premium homeowners who are ready to invest $30K+ in their dream remodel—and filter out tire-kickers.
              </p>
              <div className="text-xs text-blue-600 font-semibold">Previously: Offer Engineering™</div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Convert Clicks to Calls</h3>
              <p className="text-gray-600 text-sm mb-4">
                High-converting landing pages with your branding, reviews, and proof that build trust instantly and get consultations booked on your calendar.
              </p>
              <div className="text-xs text-blue-600 font-semibold">Previously: Conversion Highway™</div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Stay Top of Mind</h3>
              <p className="text-gray-600 text-sm mb-4">
                Smart retargeting follows up with interested homeowners across Facebook and Instagram until they're ready to say yes and book with you.
              </p>
              <div className="text-xs text-blue-600 font-semibold">Previously: Retarget & Reinforce™</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - Optimization 5 */}
      <section id="pricing" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Only Pay When You Profit</h2>
            <p className="text-xl text-gray-600">Transparent, performance-linked pricing. No retainers. No risk.</p>
            <div className="inline-block mt-4 bg-green-100 text-green-800 px-6 py-2 rounded-full font-semibold">
              ✓ No Profit = No Fee Guarantee
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$30K</div>
                <div className="text-sm text-gray-600 mb-4">Profit Generated</div>
                <div className="text-2xl font-bold text-gray-900">$5K Fee</div>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center shadow-sm border-2 border-blue-500">
                <div className="text-xs bg-blue-500 text-white px-3 py-1 rounded-full inline-block mb-2">MOST POPULAR</div>
                <div className="text-3xl font-bold text-blue-600 mb-2">$60K</div>
                <div className="text-sm text-gray-600 mb-4">Profit Generated</div>
                <div className="text-2xl font-bold text-gray-900">$7.5K Fee</div>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$100K+</div>
                <div className="text-sm text-gray-600 mb-4">Profit Generated</div>
                <div className="text-2xl font-bold text-gray-900">$10K + 10%</div>
                <div className="text-xs text-gray-500 mt-2">of profit above $100K</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h4 className="font-bold mb-3">How We Calculate Profit:</h4>
              <p className="text-sm text-gray-700 mb-3">
                Revenue minus job-cost line items (materials, subs, direct labor specific to the project), excluding overhead. Attribution window is 60 days from first contact.
              </p>
              <div className="text-xs text-gray-500 italic">
                Example: $100K project with $60K in costs = $40K profit → You pay $5K fee
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started - Optimization 6, 7 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get Started in 3 Simple Steps</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Book a Free Revenue Audit</h3>
              <p className="text-gray-600">
                We analyze your offer, current marketing, and market potential in LA & OC—no commitment required.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Get Your Custom Strategy</h3>
              <p className="text-gray-600">
                We map out your complete plan: targeting, offers, landing pages, and retargeting—tailored to your business.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Launch With Confidence</h3>
              <p className="text-gray-600">
                You only pay when we perform. If you don't profit, you don't pay. It's that simple.
              </p>
            </div>
          </div>

          {/* What Makes This Work - Reframed Section (Optimization 6, 7) */}
          <div className="bg-white rounded-xl p-8 shadow-sm max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">What Makes This System Work</h3>
            <p className="text-gray-600 mb-6 text-center">
              Our proven process requires your team's partnership to maximize results. We'll help you build the systems needed for success.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold mb-1">Service Area Details</div>
                  <div className="text-sm text-gray-600">Your service radius, prioritized ZIP codes, and minimum job size</div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold mb-1">Proof & Credentials</div>
                  <div className="text-sm text-gray-600">Reviews, project photos, and financing details (if offered)</div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold mb-1">Technical Access</div>
                  <div className="text-sm text-gray-600">Google tools, website/CMS, and phone systems for tracking</div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold mb-1">Fast Follow-Up System</div>
                  <div className="text-sm text-gray-600">We help you build a process for quick lead response and consistent follow-up</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Optimization 9 */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">How fast can I expect results?</h3>
              <p className="text-gray-600">Most clients start seeing qualified leads within 30–90 days, depending on your current online presence and market conditions.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">Do you work with every remodeler?</h3>
              <p className="text-gray-600">No. We only work with experienced kitchen, bath, and ADU remodelers in LA & OC who can deliver and close $30K+ projects.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">What if I'm already running ads?</h3>
              <p className="text-gray-600">Perfect! We'll audit your current campaigns and identify opportunities to improve targeting, conversion rates, and ROI. Many clients see immediate improvements by optimizing what's already working.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">What platforms do you use?</h3>
              <p className="text-gray-600">Primarily Google Ads for high-intent search traffic, custom-built landing pages for conversion, and retargeting on Facebook and Instagram.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">How involved do I need to be?</h3>
              <p className="text-gray-600">Minimal day-to-day involvement. You'll need to respond to leads quickly and provide initial project details and assets. We handle all ad management, optimization, and reporting.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">What makes you different from other PPC agencies?</h3>
              <p className="text-gray-600">We specialize exclusively in remodeling, we use performance-based pricing (you only pay when you profit), and we've generated $8M+ in projects for contractors—not just clicks and impressions.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">Do I keep the ad assets and data?</h3>
              <p className="text-gray-600">Yes. We believe in full transparency. All landing pages, ad accounts, and performance data belong to you.</p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold mb-2">Will you flood us with junk leads?</h3>
              <p className="text-gray-600">No. We pre-qualify every lead. If they don't meet your budget, timeline, and decision-maker criteria, they can't book your calendar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Optimization 8 */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your Remodel Revenue Engine™?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Book your free strategy audit. No commitment. No retainers. Just results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-yellow-400 text-blue-900 px-10 py-5 rounded-lg font-bold text-xl hover:bg-yellow-300 transition flex items-center justify-center gap-2">
              Book Your Free Revenue Audit
              <ArrowRight size={24} />
            </button>
            
            <button className="bg-white text-blue-600 px-10 py-5 rounded-lg font-bold text-xl hover:bg-gray-100 transition flex items-center justify-center gap-2">
              <Phone size={24} />
              (951) 775-0050
            </button>
          </div>

          <p className="text-sm text-blue-200">
            ⚡ Currently working with 12 remodelers • Limited to 3 new clients per quarter
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-white mb-4">Remodel PPC</div>
              <p className="text-sm">Performance marketing for premium remodelers in LA & Orange County.</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="text-sm mb-2">(951) 775-0050</p>
              <p className="text-sm">Corona, California</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="text-sm space-y-2">
                <li>Kitchen Remodels</li>
                <li>Bathroom Remodels</li>
                <li>ADU Construction</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p className="mb-2">
              By submitting forms, you agree to receive calls, emails, and SMS from Remodel PPC. 
              Consent not a condition of purchase. Message/data rates may apply.
            </p>
            <p>&copy; 2024 Remodel PPC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}