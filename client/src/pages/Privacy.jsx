import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiShield } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="font-display font-bold text-xl text-accent-700 mb-3">{title}</h2>
    <div className="text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

const Privacy = () => (
  <MainLayout>
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <FiShield size={26} className="text-accent-600" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-accent-700">Privacy Policy</h1>
            <p className="text-gray-500 text-sm mt-1">Last updated: January 2025</p>
          </div>
        </div>

        <div className="glass-card p-8">
          <p className="text-gray-600 leading-relaxed mb-8">
            The Cultural Heritage Preservation Platform ("we", "us", or "our") is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information
            when you use our platform.
          </p>

          <Section title="1. Information We Collect">
            <p>
              We collect information you provide directly — such as your name, email address, and profile
              details when you register or update your account.
            </p>
            <p>
              We also collect content you submit, including heritage site descriptions, images, and comments.
              Usage data such as pages visited, search queries, and interactions may be collected automatically
              to improve the platform experience.
            </p>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use collected information to:</p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>Create and manage your account</li>
              <li>Publish and manage your heritage submissions</li>
              <li>Send notifications about submission approvals and platform updates</li>
              <li>Improve platform features and performance</li>
              <li>Ensure platform security and prevent misuse</li>
            </ul>
          </Section>

          <Section title="3. Data Sharing">
            <p>
              We do not sell your personal data to third parties. Your information may be shared only in the
              following limited circumstances:
            </p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>With your explicit consent</li>
              <li>To comply with legal obligations</li>
              <li>With service providers necessary to operate the platform (e.g., cloud hosting)</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p>
              We implement industry-standard security measures including encrypted data transmission (HTTPS),
              hashed password storage, and access controls to protect your personal information.
            </p>
          </Section>

          <Section title="5. Cookies">
            <p>
              We use cookies and similar technologies to maintain your session, remember preferences, and
              analyse platform usage. You can disable cookies in your browser settings, though some features
              may not function correctly as a result.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>Access and review the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and associated data</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p>
              To exercise these rights, contact us at{' '}
              <a href="mailto:privacy@culturalheritage.in" className="text-accent-500 hover:text-accent-700 transition-colors">
                privacy@culturalheritage.in
              </a>
            </p>
          </Section>

          <Section title="7. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify registered users of
              significant changes via email. Continued use of the platform after changes constitutes
              acceptance of the updated policy.
            </p>
          </Section>

          <Section title="8. Contact Us">
            <p>
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:info@culturalheritage.in" className="text-accent-500 hover:text-accent-700 transition-colors">
                info@culturalheritage.in
              </a>
              {' '}or write to us at New Delhi, India 110001.
            </p>
          </Section>
        </div>

        <div className="flex items-center gap-4 mt-8">
          <Link to="/" className="btn-secondary inline-flex items-center gap-2 text-sm">
            <FiArrowLeft size={15} /> Back to Home
          </Link>
          <Link to="/terms" className="text-sm text-accent-500 hover:text-accent-700 transition-colors">
            View Terms of Service →
          </Link>
        </div>
      </motion.div>
    </div>
  </MainLayout>
);

export default Privacy;
