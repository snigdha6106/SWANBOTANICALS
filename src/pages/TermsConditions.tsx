import SEO from '@/components/SEO';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

const TermsConditions = () => {
  return (
    <>
      <SEO 
        title="Terms & Conditions - Swan Botanicals"
        description="Swan Botanicals Terms and Conditions - Read our terms of service for using our natural beauty products and website services."
        keywords="terms and conditions, swan botanicals terms, terms of service, user agreement"
        path="/terms-conditions"
      />
      <Header />
      <main className="min-h-screen">
      
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-6">
            Terms & Conditions
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Welcome to Swan Botanicals ("we," "our," or "us"). These Terms and Conditions ("Terms") govern your 
                use of our website and the purchase of our products. By accessing our website or making a purchase, 
                you agree to be bound by these Terms.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Please read these Terms carefully before using our services. If you do not agree with any part of 
                these terms, you may not use our website or purchase our products.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">2. Definitions</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>"Company"</strong> refers to Swan Botanicals</li>
                <li><strong>"Service"</strong> refers to the website and products offered by Swan Botanicals</li>
                <li><strong>"User," "you," or "customer"</strong> refers to the individual accessing or using the service</li>
                <li><strong>"Products"</strong> refers to the natural beauty and skincare items sold by Swan Botanicals</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">3. Use of Our Website</h2>
              <h3 className="font-display text-lg font-semibold mb-3">3.1 Acceptable Use</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You may use our website for lawful purposes only. You agree not to use the website:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>In any way that violates applicable laws or regulations</li>
                <li>To transmit or send unsolicited commercial communications</li>
                <li>To impersonate or attempt to impersonate the Company or other users</li>
                <li>To engage in any activity that could damage or overload our servers</li>
                <li>To attempt to gain unauthorized access to our systems</li>
              </ul>
              
              <h3 className="font-display text-lg font-semibold mb-3">3.2 Account Responsibility</h3>
              <p className="text-muted-foreground leading-relaxed">
                If you create an account, you are responsible for maintaining the confidentiality of your account 
                information and for all activities that occur under your account. You agree to notify us immediately 
                of any unauthorized use of your account.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">4. Product Information and Ordering</h2>
              <h3 className="font-display text-lg font-semibold mb-3">4.1 Product Descriptions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We strive to provide accurate product descriptions, but we do not warrant that product descriptions 
                or other content is accurate, complete, reliable, or error-free. Colors of products shown may vary 
                depending on your monitor settings.
              </p>
              
              <h3 className="font-display text-lg font-semibold mb-3">4.2 Pricing</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All prices are listed in Indian Rupees (INR) and are subject to change without notice. We reserve 
                the right to modify prices at any time. In case of pricing errors, we reserve the right to cancel 
                any orders placed at incorrect prices.
              </p>
              
              <h3 className="font-display text-lg font-semibold mb-3">4.3 Order Acceptance</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your order constitutes an offer to purchase our products. We reserve the right to accept or decline 
                your order for any reason. Order confirmation does not guarantee acceptance of your order.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">5. Payment Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Payment is due at the time of purchase. We accept various payment methods as indicated on our website. 
                By providing payment information, you represent and warrant that you have the legal right to use the 
                payment method.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                All payments are processed securely through third-party payment processors. We do not store your 
                payment information on our servers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">6. Shipping and Delivery</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We will make reasonable efforts to deliver products within the estimated timeframes. However, 
                delivery dates are estimates only and we are not liable for delays caused by circumstances beyond 
                our control.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Risk of loss and title to products pass to you upon delivery to the shipping carrier. Please refer 
                to our Shipping & Returns policy for detailed information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">7. Returns and Refunds</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We offer returns within 30 days of purchase for unopened products in original condition. Please 
                refer to our Refund Policy for complete details on returns, exchanges, and refunds.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Refunds will be processed using the original payment method within 5-7 business days after we 
                receive and process your return.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">8. Product Use and Safety</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our products are intended for external use only unless otherwise specified. Please read all product 
                labels and instructions carefully before use. Discontinue use if irritation occurs and consult a 
                healthcare professional if necessary.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We recommend performing a patch test before using any new product. Individual results may vary, 
                and we make no guarantees about specific outcomes from product use.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">9. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All content on our website, including but not limited to text, graphics, logos, images, and software, 
                is the property of Swan Botanicals and is protected by copyright and other intellectual property laws.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You may not reproduce, distribute, modify, or create derivative works of our content without our 
                express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">10. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To the fullest extent permitted by law, Swan Botanicals shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising from your use of our products or website.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our total liability to you for any damages shall not exceed the amount you paid for the product(s) 
                giving rise to the claim.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">11. Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to indemnify and hold harmless Swan Botanicals from any claims, damages, liabilities, 
                costs, and expenses arising from your use of our products or website, or your violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">12. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes 
                arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction 
                of the courts of Mumbai, Maharashtra.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">13. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon 
                posting on our website. Your continued use of our services after changes are posted constitutes 
                acceptance of the modified Terms.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We encourage you to review these Terms periodically for any updates or changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">14. Severability</h2>
              <p className="text-muted-foreground leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid, the remaining provisions 
                shall remain in full force and effect.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">15. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-secondary/20 rounded-lg p-6">
                <p className="text-foreground font-semibold mb-2">Swan Botanicals Legal Department</p>
                <p className="text-muted-foreground">Email: legal@swanbotanicals.co</p>
                <p className="text-muted-foreground">Phone: +91-7845293670</p>
                <p className="text-muted-foreground">
                  Address: Swan Botanicals Headquarters<br />
                  123 Botanical Avenue<br />
                  Natural Beauty District<br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>
            </section>

            <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg">
              <p className="text-foreground font-semibold mb-2">Agreement</p>
              <p className="text-muted-foreground text-sm">
                By using our website and purchasing our products, you acknowledge that you have read, understood, 
                and agree to be bound by these Terms and Conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
};

export default TermsConditions;
