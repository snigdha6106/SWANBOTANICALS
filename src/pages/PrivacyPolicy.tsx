import SEO from '@/components/SEO';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO 
        title="Privacy Policy - Swan Botanicals"
        description="Swan Botanicals Privacy Policy - Learn how we collect, use, and protect your personal information when you use our natural beauty products and services."
        keywords="privacy policy, swan botanicals privacy, data protection, personal information"
        path="/privacy-policy"
      />
      <Header />
      <main className="min-h-screen">
      
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-6">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Welcome to Swan Botanicals. We respect your privacy and are committed to protecting your personal data. 
                This privacy policy will inform you about how we look after your personal data when you visit our 
                website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">2. Data We Collect</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may collect, use, store and transfer different kinds of personal data about you:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Identity Data:</strong> First name, last name, username or similar identifier</li>
                <li><strong>Contact Data:</strong> Email address, telephone numbers, billing and delivery addresses</li>
                <li><strong>Technical Data:</strong> Internet protocol (IP) address, browser type and version, time zone setting</li>
                <li><strong>Profile Data:</strong> Your username, purchases made by you, your interests and preferences</li>
                <li><strong>Usage Data:</strong> Information about how you use our website and products</li>
                <li><strong>Marketing Data:</strong> Your preferences in receiving marketing from us and your communication preferences</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">3. How We Use Your Data</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>To process and deliver your orders</li>
                <li>To manage our relationship with you</li>
                <li>To improve our website, products/services, marketing or customer relationships</li>
                <li>To make suggestions and recommendations to you about goods or services that may be of interest to you</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">4. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We have put in place appropriate security measures to prevent your personal data from being accidentally 
                lost, used or accessed in an unauthorized way, altered or disclosed. We limit access to your personal 
                data to those employees, agents, contractors and other third parties who have a business need to know.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">5. Data Sharing</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may share your personal data with:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Service providers who provide IT and system administration services</li>
                <li>Professional advisers including lawyers, bankers, auditors and insurers</li>
                <li>Government bodies that require us to report processing activities</li>
                <li>Third parties to whom we may choose to sell, transfer, or merge parts of our business</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We require all third parties to respect the security of your personal data and to treat it in accordance with the law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">6. Your Legal Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Under certain circumstances, you have rights under data protection laws in relation to your personal data:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Request access</strong> to your personal data</li>
                <li><strong>Request correction</strong> of your personal data</li>
                <li><strong>Request erasure</strong> of your personal data</li>
                <li><strong>Object to processing</strong> of your personal data</li>
                <li><strong>Request restriction</strong> of processing your personal data</li>
                <li><strong>Request transfer</strong> of your personal data</li>
                <li><strong>Right to withdraw consent</strong> at any time</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">7. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our website uses cookies to distinguish you from other users of our website. This helps us to provide 
                you with a good experience when you browse our website and also allows us to improve our site. 
                You can set your browser to refuse all or some browser cookies, or to alert you when websites set 
                or access cookies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">8. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about this privacy policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-secondary/20 rounded-lg p-6">
                <p className="text-foreground font-semibold mb-2">Swan Botanicals Privacy Team</p>
                <p className="text-muted-foreground">Email: privacy@swanbotanicals.co</p>
                <p className="text-muted-foreground">Phone: +91-7845293670</p>
                <p className="text-muted-foreground">
                  Address: Swan Botanicals Headquarters<br />
                  123 Botanical Avenue<br />
                  Natural Beauty District<br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
