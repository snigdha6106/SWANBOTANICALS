import SEO from '@/components/SEO';
import { Clock, Package, CreditCard, AlertCircle } from 'lucide-react';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

const RefundPolicy = () => {
  return (
    <>
      <SEO 
        title="Refund Policy - Swan Botanicals"
        description="Swan Botanicals Refund Policy - Learn about our return and refund process for natural beauty products. Easy returns within 30 days."
        keywords="refund policy, swan botanicals returns, money back guarantee, product returns"
        path="/refund-policy"
      />
      <Header />
      <main className="min-h-screen">
      
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-6">
            Refund Policy
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          {/* Quick Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">30-Day Returns</h3>
              <p className="text-muted-foreground text-sm">Return unopened products within 30 days of purchase</p>
            </div>
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <Package className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">Original Packaging</h3>
              <p className="text-muted-foreground text-sm">Products must be in original, unopened condition</p>
            </div>
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <CreditCard className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">Quick Refunds</h3>
              <p className="text-muted-foreground text-sm">Refunds processed within 5-7 business days</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">1. Return Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We want you to be completely satisfied with your Swan Botanicals purchase. If you're not happy with 
                your order, you can return it within 30 days of the purchase date for a full refund.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To be eligible for a return, items must be:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Unopened and unused in their original condition</li>
                <li>In the original packaging with all labels intact</li>
                <li>Returned within 30 days of the purchase date</li>
                <li>Accompanied by the original receipt or proof of purchase</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">2. Non-Returnable Items</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For health and safety reasons, certain items cannot be returned:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Opened or used products</li>
                <li>Products returned more than 30 days after purchase</li>
                <li>Gift cards and promotional items</li>
                <li>Custom or personalized products</li>
                <li>Products without original packaging or labels</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">3. How to Return Your Order</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground mb-2">Step 1: Contact Us</h4>
                  <p className="text-muted-foreground">
                    Email us at returns@swanbotanicals.co with your order number and reason for return. 
                    We'll provide you with a return authorization number and instructions.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground mb-2">Step 2: Package Your Items</h4>
                  <p className="text-muted-foreground">
                    Pack your items securely in the original packaging. Include the return authorization number 
                    and your receipt or proof of purchase.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground mb-2">Step 3: Ship Your Return</h4>
                  <p className="text-muted-foreground">
                    Send your package to the address we provide. We recommend using a trackable shipping method. 
                    Return shipping costs are the responsibility of the customer unless the return is due to our error.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">4. Refund Process</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Once we receive your returned item, we will inspect it and notify you of the approval or rejection 
                of your refund. If approved, your refund will be processed automatically.
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Refunds are issued to the original payment method</li>
                <li>Processing takes 5-7 business days after we receive your return</li>
                <li>You will receive a confirmation email once your refund is processed</li>
                <li>Original shipping charges are non-refundable unless the return is due to our error</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">5. Exchanges</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We do not offer direct exchanges. If you need a different product, please return the original 
                item for a refund and place a new order for the item you want.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">6. Damaged or Defective Items</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you receive a damaged or defective product, please contact us immediately at 
                support@swanbotanicals.co with photos of the item and packaging. We will arrange 
                for a replacement or full refund, including return shipping costs.
              </p>
            </section>

            <div className="bg-orange-50 border-l-4 border-orange-400 p-6 rounded-r-lg">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-orange-400 mr-3 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-orange-800 mb-2">Important Notes</h3>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Sale items are final sale and cannot be returned</li>
                    <li>• International returns may take longer to process</li>
                    <li>• Customers are responsible for return shipping costs unless the return is due to our error</li>
                    <li>• Refunds do not include original shipping charges</li>
                  </ul>
                </div>
              </div>
            </div>

            <section className="mt-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about our refund policy, please don't hesitate to contact us:
              </p>
              <div className="bg-secondary/20 rounded-lg p-6">
                <p className="text-foreground font-semibold mb-2">Swan Botanicals Customer Service</p>
                <p className="text-muted-foreground">Returns Email: returns@swanbotanicals.co</p>
                <p className="text-muted-foreground">Support Email: support@swanbotanicals.co</p>
                <p className="text-muted-foreground">Phone: +91-7845293670</p>
                <p className="text-muted-foreground">Hours: Monday - Friday, 9am - 6pm IST</p>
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

export default RefundPolicy;
