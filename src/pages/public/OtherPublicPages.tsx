import React from 'react';
import { PhoneCall, Shield, Radio, HeartPulse, Flame, Car, CloudLightning, LifeBuoy, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EmergencySupportPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-black uppercase tracking-widest text-red-600">Immediate Rescue Assistance</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950">24/7 Tourist Emergency Hotlines</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          If you are in immediate danger, use the digital SOS broadcast below or call the centralized toll-free helplines.
        </p>
      </div>

      {/* Primary SOS Action Card */}
      <div className="p-8 rounded-3xl bg-red-600 text-white text-center space-y-4 shadow-xl shadow-red-600/30">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto animate-sos-pulse">
          <Radio className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black">Trigger Instant GPS SOS Broadcast</h2>
        <p className="text-xs sm:text-sm text-red-100 max-w-md mx-auto">
          Sends your precise coordinates, passport/ID, and medical summary straight to the National Police and Trauma Command Center.
        </p>
        <div className="pt-2">
          <Link
            to="/tourist/sos"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white hover:bg-slate-100 text-red-600 rounded-2xl font-black text-sm shadow-xl transition-all hover:scale-105"
          >
            <Radio className="w-4 h-4" />
            <span>DISPATCH SOS NOW</span>
          </Link>
        </div>
      </div>

      {/* Emergency Helplines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'National Emergency Helpline',
            number: '112',
            sub: 'All-India unified emergency response for Police, Fire, and Ambulance.',
            icon: <PhoneCall className="w-6 h-6 text-red-600" />,
          },
          {
            title: 'Tourist Helpline (Ministry of Tourism)',
            number: '1363 / 1800-11-1363',
            sub: 'Multilingual tourist helpline operational 24x7 in 12 languages.',
            icon: <Shield className="w-6 h-6 text-blue-600" />,
          },
          {
            title: 'National Disaster Response (NDRF)',
            number: '011-24363260',
            sub: 'Specialized search, watercraft, and mountain rescue operations.',
            icon: <CloudLightning className="w-6 h-6 text-amber-600" />,
          },
        ].map((line, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 w-fit border">{line.icon}</div>
            <h3 className="font-bold text-sm text-slate-900">{line.title}</h3>
            <div className="font-mono text-xl font-black text-blue-600">{line.number}</div>
            <p className="text-xs text-slate-500 leading-relaxed">{line.sub}</p>
          </div>
        ))}
      </div>

      {/* Response Force Categories */}
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-slate-900">Coordinated Response Units on Standby</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-700 font-medium">
          <div className="p-3 bg-white rounded-xl border flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" />
            <span>Tourist Beat Police</span>
          </div>
          <div className="p-3 bg-white rounded-xl border flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-red-600" />
            <span>ALS Trauma Units</span>
          </div>
          <div className="p-3 bg-white rounded-xl border flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-600" />
            <span>Quick Fire Tenders</span>
          </div>
          <div className="p-3 bg-white rounded-xl border flex items-center gap-2">
            <LifeBuoy className="w-4 h-4 text-emerald-600" />
            <span>Coastal Watercraft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-black uppercase tracking-widest text-blue-600">About the Solution</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950">Smart India Hackathon Tourist Safety Platform</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Developed to eliminate the gap between tourist distress calls and rapid field rescue, this system connects international and domestic travelers with government authorities in real-time.
        </p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 space-y-4 leading-relaxed">
        <h3 className="text-lg font-bold text-slate-900">Project Mission</h3>
        <p>
          Tourism in India represents one of the most vibrant sectors of cultural exchange and economic growth. However, rapid geographical movement, unexpected natural hazards, and language barriers can expose tourists to critical emergencies. The Tourist Safety System guarantees sub-5-minute emergency response times by integrating digital identity verification, telemetry-enabled mobile apps, and command-level dispatch algorithms.
        </p>

        <h3 className="text-lg font-bold text-slate-900">System Security & Consent Architecture</h3>
        <p>
          We adhere to strict data localization and privacy principles. Location coordinates are only processed when the tourist explicitly grants consent. Sensitive identity credentials (such as Aadhaar or Passport numbers) are masked at rest and in transit.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 not-prose">
          <div className="p-4 rounded-xl bg-slate-50 border text-center space-y-1">
            <div className="font-mono text-2xl font-black text-blue-600">100%</div>
            <div className="text-xs text-slate-600 font-semibold">Consent-Driven Telemetry</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border text-center space-y-1">
            <div className="font-mono text-2xl font-black text-emerald-600">SHA-256</div>
            <div className="text-xs text-slate-600 font-semibold">Tokenized Identity</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border text-center space-y-1">
            <div className="font-mono text-2xl font-black text-purple-600">&lt;5s</div>
            <div className="text-xs text-slate-600 font-semibold">Command Notification SLA</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-black uppercase tracking-widest text-blue-600">Get In Touch</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950">Tourist Safety Helpdesk & Hubs</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          For non-emergency inquiries, partnership requests, or feedback regarding the platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-slate-900">National Headquarters</h3>
            <div className="space-y-2 text-xs text-slate-600">
              <p><strong>Address:</strong> Central Command Directorate, Transport Bhavan, Sansad Marg, New Delhi 110001</p>
              <p><strong>Email:</strong> support@touristsafety.gov.in</p>
              <p><strong>Toll-Free Control Room:</strong> 1800-11-1363</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-base text-slate-900">Send an Inquiry</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you. Your message has been received by the Tourist Safety Administration.');
            }}
            className="space-y-3 text-xs"
          >
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="Full Name"
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="example123@example.com"
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Subject</label>
              <input
                type="text"
                required
                placeholder="Inquiry / Feedback"
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Message</label>
              <textarea
                rows={3}
                required
                placeholder="Write your message here..."
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
