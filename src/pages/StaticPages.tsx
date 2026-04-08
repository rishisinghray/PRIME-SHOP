import React from 'react';
import { Header, LiveTicker } from '../components/Header';
import { Footer, BottomNav } from '../components/Footer';
import { motion } from 'motion/react';
import { Shield, FileText, Info, Mail, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PageLayout: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <LiveTicker />
    <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-bold mb-8">
        <ArrowLeft className="w-5 h-5" />
        Back to Home
      </Link>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-[40px] border border-gray-100 shadow-xl shadow-primary/5"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            {icon}
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">{title}</h1>
        </div>
        <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-6">
          {children}
        </div>
      </motion.div>
    </main>
    <Footer />
    <BottomNav />
  </div>
);

export const AboutPage = () => (
  <PageLayout title="About Us" icon={<Info className="w-6 h-6" />}>
    <p>Welcome to <strong>PRIME STORE</strong>, your ultimate destination for the best deals, coupons, and offers from India's top e-commerce stores.</p>
    <p>Our mission is simple: to help you save money on every purchase. We know how overwhelming it can be to find the right deal at the right time, so we do the hard work for you. Our team scans thousands of products across Amazon, Flipkart, Myntra, and more to bring you only the hottest, verified deals.</p>
    <h3 className="text-xl font-bold text-gray-900 mt-8">Why Choose PRIME STORE?</h3>
    <ul className="list-disc pl-6 space-y-2">
      <li><strong>Verified Deals:</strong> Every deal is checked for accuracy and availability.</li>
      <li><strong>Real-Time Updates:</strong> We post deals as they happen, so you never miss a price drop.</li>
      <li><strong>Smart Discovery:</strong> Our advanced discovery system helps us find hidden gems that others might miss.</li>
      <li><strong>Community First:</strong> We are built by shoppers, for shoppers.</li>
    </ul>
  </PageLayout>
);

export const ContactPage = () => (
  <PageLayout title="Contact Us" icon={<Mail className="w-6 h-6" />}>
    <p>Have a question, feedback, or a deal to share? We'd love to hear from you!</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
        <h4 className="font-bold text-gray-900 mb-2">Email Us</h4>
        <p className="text-sm">General Inquiries: <a href="mailto:support@primestore.com" className="text-primary font-bold">support@primestore.com</a></p>
        <p className="text-sm">Partnerships: <a href="mailto:partners@primestore.com" className="text-primary font-bold">partners@primestore.com</a></p>
      </div>
      <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
        <h4 className="font-bold text-gray-900 mb-2">Social Media</h4>
        <p className="text-sm">Join our Telegram: <a href="https://t.me/PrimeAffiliateHub" className="text-primary font-bold">@PRIME_STORE</a></p>
        <p className="text-sm">Follow us on WhatsApp: <a href="#" className="text-primary font-bold">PRIME STORE Channel</a></p>
      </div>
    </div>
    <p className="mt-8 italic text-sm text-gray-400">We typically respond to emails within 24-48 hours.</p>
  </PageLayout>
);

export const PrivacyPage = () => (
  <PageLayout title="Privacy Policy" icon={<Shield className="w-6 h-6" />}>
    <p>At PRIME STORE, we take your privacy seriously. This policy explains how we collect, use, and protect your information.</p>
    <h3 className="text-xl font-bold text-gray-900">1. Information We Collect</h3>
    <p>We collect basic information when you use our site, such as your IP address, browser type, and pages visited. If you log in via Google, we receive your name, email, and profile picture to personalize your experience.</p>
    <h3 className="text-xl font-bold text-gray-900">2. Cookies</h3>
    <p>We use cookies to understand how you use our site and to remember your preferences (like saved deals). Our affiliate partners also use cookies to track purchases so we can earn a commission.</p>
    <h3 className="text-xl font-bold text-gray-900">3. Third-Party Links</h3>
    <p>Our site contains links to other websites (Amazon, Flipkart, etc.). We are not responsible for their privacy practices or content.</p>
  </PageLayout>
);

export const TermsPage = () => (
  <PageLayout title="Terms & Conditions" icon={<FileText className="w-6 h-6" />}>
    <p>By using PRIME STORE, you agree to the following terms and conditions.</p>
    <h3 className="text-xl font-bold text-gray-900">1. Use of Content</h3>
    <p>All content on this site is for informational purposes only. While we strive for accuracy, prices and availability can change at any moment on the merchant's site.</p>
    <h3 className="text-xl font-bold text-gray-900">2. Affiliate Relationships</h3>
    <p>PRIME STORE is a participant in various affiliate programs. We earn a commission when you make a purchase through our links at no extra cost to you.</p>
    <h3 className="text-xl font-bold text-gray-900">3. Limitation of Liability</h3>
    <p>We are not responsible for any issues arising from your purchases on third-party sites. All transactions are between you and the merchant.</p>
  </PageLayout>
);

export const AffiliateDisclosurePage = () => (
  <PageLayout title="Affiliate Disclosure" icon={<AlertTriangle className="w-6 h-6" />}>
    <p>In compliance with the FTC guidelines, please assume the following about links and posts on this site:</p>
    <p><strong>PRIME STORE</strong> is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.in.</p>
    <p>Additionally, we participate in affiliate programs with Flipkart, Myntra, Ajio, and other merchants. This means that when you click on a link and make a purchase, we may receive a small commission. This helps us keep the site running and free for everyone!</p>
    <p><strong>Important:</strong> This does NOT affect the price you pay. You get the same great deal, and we get a small "thank you" from the store for sending you their way.</p>
  </PageLayout>
);
