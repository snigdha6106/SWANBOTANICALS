import SEO from '@/components/SEO';
import { Truck, MapPin, Clock, Package, Shield, RefreshCw } from 'lucide-react';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

const ShippingReturns = () => {
  return (
    <>
      <SEO 
        title="Shipping & Returns - Swan Botanicals"
        description="Swan Botanicals shipping information and returns policy. Free shipping on orders over ₹999. Easy returns within 30 days."
        keywords="shipping policy, returns, delivery, swan botanicals shipping, free shipping"
        path="/shipping-returns"
      />
      <Header />
      <main className="min-h-screen">
      
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-6">
            Shipping & Returns
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Fast, reliable delivery and easy returns for all your natural beauty needs.
          </p>

          {/* Quick Info Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <Truck className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">Free Shipping</h3>
              <p className="text-muted-foreground text-sm">On orders over ₹999 within India</p>
            </div>
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">3-5 Day Delivery</h3>
              <p className="text-muted-foreground text-sm">Standard shipping across India</p>
            </div>
            <div className="bg-secondary/20 rounded-lg p-6 text-center">
              <RefreshCw className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold mb-2">Easy Returns</h3>
              <p className="text-muted-foreground text-sm">30-day return policy</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Shipping Information */}
            <div>
              <h2 className="font-display text-3xl font-bold text-primary mb-6">Shipping Information</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">Shipping Rates</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-secondary/10 rounded-lg">
                      <span className="text-foreground">Orders over ₹999</span>
                      <span className="font-semibold text-primary">FREE</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary/10 rounded-lg">
                      <span className="text-foreground">Orders under ₹999</span>
                      <span className="font-semibold">₹99</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary/10 rounded-lg">
                      <span className="text-foreground">Express Delivery (1-2 days)</span>
                      <span className="font-semibold">₹199</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">Delivery Timeline</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border-l-4 border-primary">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">Metro Cities</p>
                        <p className="text-muted-foreground text-sm">Mumbai, Delhi, Bangalore, Chennai - 2-3 days</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-primary">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">Major Cities</p>
                        <p className="text-muted-foreground text-sm">State capitals and major cities - 3-4 days</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-primary">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">Other Areas</p>
                        <p className="text-muted-foreground text-sm">Remote locations - 5-7 days</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">Order Processing</h3>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Orders placed before 2 PM IST are processed the same day</li>
                    <li>• Orders placed after 2 PM IST are processed the next business day</li>
                    <li>• Weekend orders are processed on the next business day</li>
                    <li>• You'll receive a tracking number once your order ships</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                  <div className="flex">
                    <Package className="h-5 w-5 text-blue-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-1">Secure Packaging</h4>
                      <p className="text-blue-700 text-sm">
                        All orders are carefully packaged to ensure your products arrive in perfect condition.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Returns Information */}
            <div>
              <h2 className="font-display text-3xl font-bold text-primary mb-6">Returns & Exchanges</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">Return Policy</h3>
                  <p className="text-muted-foreground mb-4">
                    We want you to love your Swan Botanicals products. If you're not completely satisfied, 
                    you can return unopened items within 30 days of purchase for a full refund.
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• 30-day return window from purchase date</li>
                    <li>• Items must be unopened and unused</li>
                    <li>• Original packaging and labels required</li>
                    <li>• Receipt or proof of purchase needed</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">How to Return</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">1</div>
                      <div>
                        <p className="font-semibold text-foreground">Contact us</p>
                        <p className="text-muted-foreground text-sm">Email returns@swanbotanicals.co with your order details</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">2</div>
                      <div>
                        <p className="font-semibold text-foreground">Get authorization</p>
                        <p className="text-muted-foreground text-sm">We'll send you a return authorization number</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">3</div>
                      <div>
                        <p className="font-semibold text-foreground">Ship it back</p>
                        <p className="text-muted-foreground text-sm">Pack securely and ship to our returns center</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">4</div>
                      <div>
                        <p className="font-semibold text-foreground">Get refunded</p>
                        <p className="text-muted-foreground text-sm">Refund processed within 5-7 business days</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">Non-Returnable Items</h3>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Opened or used products</li>
                    <li>• Items returned after 30 days</li>
                    <li>• Gift cards and promotional items</li>
                    <li>• Custom or personalized products</li>
                  </ul>
                </div>

                <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                  <div className="flex">
                    <Shield className="h-5 w-5 text-green-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-800 mb-1">Quality Guarantee</h4>
                      <p className="text-green-700 text-sm">
                        Received a damaged or defective product? We'll replace it or provide a full refund, including return shipping.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-12 bg-secondary/10 rounded-lg p-8">
            <h2 className="font-display text-2xl font-bold text-primary mb-6 text-center">Shipping & Returns FAQ</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Do you ship internationally?</h4>
                <p className="text-muted-foreground text-sm mb-4">Currently, we only ship within India. International shipping is coming soon!</p>
                
                <h4 className="font-semibold text-foreground mb-2">Can I change my delivery address?</h4>
                <p className="text-muted-foreground text-sm mb-4">Contact us within 24 hours of placing your order to change the delivery address.</p>
                
                <h4 className="font-semibold text-foreground mb-2">What if my package is lost?</h4>
                <p className="text-muted-foreground text-sm">We'll work with the shipping carrier to locate your package and arrange a replacement if needed.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">How do I track my order?</h4>
                <p className="text-muted-foreground text-sm mb-4">You'll receive a tracking number via email once your order ships.</p>
                
                <h4 className="font-semibold text-foreground mb-2">Can I exchange a product?</h4>
                <p className="text-muted-foreground text-sm mb-4">We don't offer direct exchanges. Please return the item for a refund and place a new order.</p>
                
                <h4 className="font-semibold text-foreground mb-2">Who pays for return shipping?</h4>
                <p className="text-muted-foreground text-sm">Customers pay return shipping unless the return is due to our error.</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-8 text-center">
            <h3 className="font-display text-xl font-bold text-primary mb-4">Need Help?</h3>
            <p className="text-muted-foreground mb-4">
              Our customer service team is here to help with any shipping or return questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:support@swanbotanicals.co" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Email Support
              </a>
              <a 
                href="tel:+917845293670" 
                className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
};

export default ShippingReturns;
