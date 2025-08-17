import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Leaf, CheckCircle, Package, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import AnimatedElement from '@/components/ui/animated';
import SEO from '@/components/SEO';
import { useCart } from '@/contexts/CartContext';
import { getProductById } from '@/data/products';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const product = id ? getProductById(id) : undefined;
  
  if (!product) {
    return (
      <>
        <Header />
        <main className="container py-16">
          <div className="text-center">
            <h1 className="text-2xl font-display mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/products')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Products
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0]
    });
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <>
      <SEO
        title={product.name}
        description={product.description}
        keywords={`${product.name}, ${product.category}, hair care, natural, botanical, GLOHA, Swan Botanicals`}
        path={`/product/${product.id}`}
        image={product.images[0]}
        type="article"
      />
      
      <Header />
      
      <main className="container py-8">
        {/* Back Button */}
        <AnimatedElement direction="up" delay={100}>
          <Button 
            variant="ghost" 
            onClick={() => navigate('/products')}
            className="mb-6 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </AnimatedElement>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <AnimatedElement direction="left" delay={200}>
            <div className="space-y-4">
              {/* Main Image with Navigation */}
              <div className="relative aspect-square rounded-xl overflow-hidden border shadow-elev group">
                <img
                  src={product.images[selectedImageIndex]}
                  alt={`${product.alt} - Image ${selectedImageIndex + 1}`}
                  className="w-full h-full object-contain transition-all duration-300 hover:scale-105"
                />
                
                {/* Navigation Arrows - Only show if more than 1 image */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    
                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {selectedImageIndex + 1} / {product.images.length}
                    </div>
                  </>
                )}
              </div>
              
              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                        selectedImageIndex === index 
                          ? 'border-primary shadow-md' 
                          : 'border-transparent hover:border-primary/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.alt} thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedElement>

          {/* Product Information */}
          <AnimatedElement direction="right" delay={300}>
            <div className="space-y-6">
              {/* Product Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {product.category}
                  </Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Leaf className="h-3 w-3 mr-1" />
                    {product.botanicalPercentage} Botanical
                  </Badge>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Package className="h-4 w-4" />
                    {product.volume}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    For {product.suitableFor}
                  </span>
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price and Add to Cart */}
              <div className="border-t border-b py-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-3xl font-bold text-primary">₹{product.price}</span>
                    <span className="text-sm text-muted-foreground ml-2">Inclusive of all taxes</span>
                  </div>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full" 
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Free shipping on orders above ₹499
                </div>
              </div>

              {/* Key Benefits */}
              {product.benefits && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-primary" />
                      Key Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {product.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </AnimatedElement>
        </div>

        {/* Detailed Information Sections */}
        <div className="space-y-8">
          {/* About This Item - Full Width */}
          <AnimatedElement direction="up" delay={500}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  About This Item
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ul className="space-y-3">
                    {product.aboutItems.slice(0, Math.ceil(product.aboutItems.length / 2)).map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {product.aboutItems.slice(Math.ceil(product.aboutItems.length / 2)).map((item, index) => (
                      <li key={index + Math.ceil(product.aboutItems.length / 2)} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </AnimatedElement>

          {/* Key Ingredients and How to Use Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Key Ingredients */}
            {product.keyIngredients && (
              <AnimatedElement direction="up" delay={600}>
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-primary" />
                      Key Ingredients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {product.keyIngredients.map((ingredient, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="h-2 w-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                          <span className="text-sm leading-relaxed">{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}

            {/* How to Use */}
            {product.howToUse && (
              <AnimatedElement direction="up" delay={700}>
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-primary" />
                      How to Use
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {product.howToUse.map((step, index) => (
                        <li key={index} className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <span className="text-sm leading-relaxed pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}
          </div>
        </div>

        {/* Related Products or CTA */}
        <AnimatedElement direction="up" delay={800}>
          <div className="mt-16 text-center bg-secondary/50 rounded-2xl p-8">
            <h3 className="text-2xl font-display font-bold mb-4">Complete Your Hair Care Routine</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Discover our full range of botanical hair care products for the ultimate healthy hair transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/products')}>
                View All Products
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/quiz')}>
                Take Hair Quiz
              </Button>
            </div>
          </div>
        </AnimatedElement>
      </main>
      
      <Footer />
    </>
  );
};

export default ProductDetail;
