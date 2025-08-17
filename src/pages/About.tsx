import { Leaf, Heart, Shield, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

const About = () => {
  return (
    <>
      <SEO 
        title="About Us - Swan Botanicals"
        description="Learn about Swan Botanicals' mission to craft confidence through botanical beauty, gentle care, and nature's finest ingredients."
        keywords="about swan botanicals, natural skincare, botanical beauty, organic products"
        path="/about"
      />
      <Header />
      <main className="min-h-screen">
      
      <div className="container py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-6">
            About Swan Botanicals
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Crafting confidence through botanical beauty, gentle care, and nature's finest ingredients. 
            We believe in the power of plants to nourish, heal, and transform.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-3xl font-bold text-primary mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Swan Botanicals was born from a simple belief: that nature holds the key to radiant, healthy skin and hair. 
              Our journey began with a passion for discovering the incredible power of botanical ingredients and their 
              ability to transform beauty routines into rituals of self-care.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Every product we create is a testament to this philosophy, carefully formulated with the finest natural 
              ingredients sourced from around the world. We combine traditional botanical wisdom with modern science 
              to create products that are both effective and gentle.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, Swan Botanicals continues to grow with a commitment to sustainability, quality, and the belief 
              that everyone deserves to feel confident in their own skin.
            </p>
          </div>
          <div className="bg-secondary/30 rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <Leaf className="h-24 w-24 text-primary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-primary mb-2">Nature First</h3>
              <p className="text-muted-foreground">
                Harnessing the power of botanicals for authentic beauty solutions
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="font-display text-3xl font-bold text-primary text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Natural</h3>
              <p className="text-muted-foreground text-sm">
                We use only the finest botanical ingredients, sourced sustainably and ethically.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Gentle</h3>
              <p className="text-muted-foreground text-sm">
                Our formulations are designed to be gentle yet effective for all skin types.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Safe</h3>
              <p className="text-muted-foreground text-sm">
                Quality and safety are our top priorities in every product we create.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Community</h3>
              <p className="text-muted-foreground text-sm">
                We believe in building a community around natural beauty and self-care.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-secondary/20 rounded-lg p-8 lg:p-12 text-center">
          <h2 className="font-display text-3xl font-bold text-primary mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            To empower individuals on their journey to natural beauty and wellness through carefully crafted 
            botanical products that honor both tradition and innovation. We are committed to creating products 
            that not only deliver exceptional results but also contribute to a more sustainable and beautiful world.
          </p>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
};

export default About;
