import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiUsers, FiMapPin, FiBook, FiShield } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }) };

const About = () => (
  <MainLayout>
    {/* Hero */}
    <section className="py-20 bg-gradient-to-br from-accent-700 to-accent-600 pattern-overlay text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="font-display font-bold text-5xl mb-5">About Our Platform</motion.h1>
        <motion.p initial="hidden" animate="visible" custom={1} variants={fadeUp} className="text-primary-200 text-xl leading-relaxed">
          We are India's premier digital platform dedicated to preserving, documenting, and celebrating our nation's extraordinary cultural heritage.
        </motion.p>
      </div>
    </section>

    {/* Mission */}
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="badge badge-buff mb-4">Our Mission</span>
            <h2 className="section-heading mb-5">Preserving Heritage for Future Generations</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Cultural Heritage Preservation Platform was founded with a singular mission: to create a comprehensive, accessible, and authoritative digital repository of India's vast cultural heritage.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From ancient temples and archaeological sites to living traditions, festivals, and folk arts, we document everything that makes India's culture unique and irreplaceable.
            </p>
            <Link to="/heritage" className="btn-primary inline-flex items-center gap-2">Explore Heritage <FiArrowRight /></Link>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
            <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80" alt="Heritage" className="rounded-3xl shadow-cultural-xl" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-cream-300">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-3">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <FiShield size={24} />, title: 'Preservation', desc: 'Safeguarding India\'s cultural heritage through comprehensive digital documentation.', color: 'bg-primary-100 text-accent-600' },
            { icon: <FiBook size={24} />, title: 'Education', desc: 'Making heritage knowledge accessible to students, researchers, and the public.', color: 'bg-blue-100 text-blue-600' },
            { icon: <FiUsers size={24} />, title: 'Community', desc: 'Building a global community of heritage enthusiasts and cultural advocates.', color: 'bg-green-100 text-green-600' },
            { icon: <FiMapPin size={24} />, title: 'Discovery', desc: 'Enabling people to discover and experience India\'s heritage through technology.', color: 'bg-orange-100 text-orange-600' },
          ].map((v, i) => (
            <motion.div key={v.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="glass-card p-6 text-center">
              <div className={`w-12 h-12 ${v.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>{v.icon}</div>
              <h3 className="font-display font-semibold text-accent-700 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-600">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-3">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {[
            { q: 'How can I contribute to the platform?', a: 'Register as a Researcher to upload heritage sites, museums, festivals, and documents. All contributions go through an admin review process before being published.' },
            { q: 'Is the platform free to use?', a: 'Yes! The platform is completely free for visitors and researchers. You can browse all heritage content, use the interactive map, and download archives without any charge.' },
            { q: 'How are heritage submissions verified?', a: 'All submissions are reviewed by our admin team for accuracy and completeness. We verify historical facts and ensure content meets our quality standards before publication.' },
            { q: 'Can I download heritage information for research?', a: 'Yes, registered users can download heritage information and archived documents for research purposes. Please cite the platform in your academic work.' },
            { q: 'How do I report inaccurate information?', a: 'Use the "Suggest Correction" feature on any heritage page, or contact us directly through the contact form. Our team will review and update accordingly.' },
          ].map((item, i) => (
            <motion.details key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.05} variants={fadeUp} className="glass-card p-5 group cursor-pointer">
              <summary className="font-semibold text-accent-700 list-none flex items-center justify-between">
                {item.q}
                <span className="text-primary-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">{item.a}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  </MainLayout>
);

export default About;
