import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiFileText } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="font-display font-bold text-xl text-accent-700 mb-3">{title}</h2>
    <div className="text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

const Terms = () => (
  <MainLayout>
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: 'Terms of Service' }]} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <FiFileText size={26} className="text-accent-600" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-accent-700">Terms of Service</h1>
            <p className="text-gray-500 text-sm mt-1">Last updated: January 2025</p>
          </div>
        </div>

        <div className="glass-card p-8">
          <p className="text-gray-600 leading-relaxed mb-8">
            By accessing or using the Cultural Heritage Preservation Platform ("the Platform"), you agree to
            be bound by these Terms of Service. Please read them carefully before using our services.
          </p>

          <Section title="1. Acceptance of Terms">
            <p>
              These Terms constitute a legally binding agreement between you and the Cultural Heritage
              Preservation Platform. If you do not agree with any part of these terms, you may not use
              the Platform.
            </p>
          </Section>

          <Section title="2. Use of the Platform">
            <p>You may use the Platform for lawful purposes only. You agree not to:</p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>Submit false, misleading, or plagiarised content</li>
              <li>Upload content that infringes on intellectual property rights</li>
              <li>Harass, threaten, or harm other users</li>
              <li>Attempt to gain unauthorised access to any part of the Platform</li>
              <li>Use automated tools to scrape or harvest content without permission</li>
              <li>Impersonate any person or organisation</li>
            </ul>
          </Section>

          <Section title="3. User Accounts">
            <p>
              You are responsible for maintaining the confidentiality of your account credentials.
              You must notify us immediately of any unauthorised use of your account. We reserve the
              right to suspend or terminate accounts that violate these Terms.
            </p>
          </Section>

          <Section title="4. Content Submissions">
            <p>
              By submitting content (heritage descriptions, images, research documents), you grant the
              Platform a non-exclusive, royalty-free licence to display, reproduce, and distribute your
              content for the purpose of cultural preservation and education.
            </p>
            <p>
              You represent that you have the necessary rights to submit such content and that it does
              not infringe the rights of any third party. All submissions are subject to review and
              approval before publication.
            </p>
          </Section>

          <Section title="5. Intellectual Property">
            <p>
              The Platform's design, software, branding, and original content are owned by the Cultural
              Heritage Preservation Platform and protected by applicable intellectual property laws.
              You may not reproduce or distribute Platform content without explicit written permission.
            </p>
          </Section>

          <Section title="6. Disclaimer of Warranties">
            <p>
              The Platform is provided "as is" without warranties of any kind, express or implied.
              We do not warrant that the Platform will be error-free, uninterrupted, or free of harmful
              components.
            </p>
          </Section>

          <Section title="7. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, the Platform shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your use of the Platform or
              any content submitted by users.
            </p>
          </Section>

          <Section title="8. Governing Law">
            <p>
              These Terms are governed by the laws of India. Any disputes arising out of these Terms
              shall be subject to the exclusive jurisdiction of the courts in New Delhi, India.
            </p>
          </Section>

          <Section title="9. Changes to Terms">
            <p>
              We may modify these Terms at any time. We will notify registered users of material changes
              via email or a prominent notice on the Platform. Your continued use after changes constitutes
              acceptance of the revised Terms.
            </p>
          </Section>

          <Section title="10. Contact">
            <p>
              Questions about these Terms? Contact us at{' '}
              <a href="mailto:legal@culturalheritage.in" className="text-accent-500 hover:text-accent-700 transition-colors">
                legal@culturalheritage.in
              </a>
            </p>
          </Section>
        </div>

        <div className="flex items-center gap-4 mt-8">
          <Link to="/" className="btn-secondary inline-flex items-center gap-2 text-sm">
            <FiArrowLeft size={15} /> Back to Home
          </Link>
          <Link to="/privacy" className="text-sm text-accent-500 hover:text-accent-700 transition-colors">
            View Privacy Policy →
          </Link>
        </div>
      </motion.div>
    </div>
  </MainLayout>
);

export default Terms;
