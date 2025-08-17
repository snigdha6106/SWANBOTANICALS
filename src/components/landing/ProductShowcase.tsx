import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { productsData } from "@/data/products";

const products = productsData;

export const ProductShowcase = () => {
  const { addItem } = useCart();
  const navigate = useNavigate();
  
  // Group products by category
  const categories = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, typeof products>);

  return (
    <section className="container py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-display text-3xl md:text-4xl">GLOHA Hair Care Collection</h2>
        <p className="text-muted-foreground mt-3">Our essential hair care collection featuring premium shampoos, conditioners, and hair oils — with no sulphates, parabens, or silicones.</p>
        <p className="text-sm text-muted-foreground mt-2">Explore our complete range of hair care products organized by category.</p>
      </div>

      {/* Special layout for Conditioner and Hair Oil side by side */}
      {(categories['Conditioner'] || categories['Hair Oil']) && (
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories['Conditioner'] && (
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-center mb-8 text-primary">Conditioner</h3>
                <div className="relative">
                  <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
                    <CarouselContent className="justify-center">
                      {categories['Conditioner'].map((p) => (
                        <CarouselItem key={p.id} className="md:basis-1/2 lg:basis-full">
                          <figure className="p-4 border rounded-xl bg-card shadow-elev h-full flex flex-col hover:shadow-lg transition-shadow">
                            <div className="relative">
                              <Carousel className="w-full" opts={{ loop: true }}>
                                <CarouselContent>
                                  {p.images.map((imageSrc, index) => (
                                    <CarouselItem key={index}>
                                      <img src={imageSrc} alt={`${p.alt} - Image ${index + 1}`} loading="lazy" className="w-full h-[280px] object-contain rounded-md" />
                                    </CarouselItem>
                                  ))}
                                </CarouselContent>
                                <CarouselPrevious className="left-2" />
                                <CarouselNext className="right-2" />
                              </Carousel>
                              <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded-full">
                                {p.category}
                              </div>
                            </div>
                            <figcaption className="mt-4 flex-1 flex flex-col">
                              <div className="flex-1 cursor-pointer" onClick={() => navigate(`/product/${p.id}`)}>
                                <p className="font-medium text-lg hover:text-primary transition-colors">{p.name}</p>
                                <p className="text-sm text-muted-foreground mt-1">₹{p.price}</p>
                              </div>
                              <div className="space-y-2 mt-3">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  className="w-full"
                                  onClick={() => navigate(`/product/${p.id}`)}
                                >
                                  View Details
                                </Button>
                                <Button 
                                  variant="hero" 
                                  className="w-full"
                                  onClick={() => addItem({ id: p.id, name: p.name, price: p.price, image: p.images[0] })}
                                >
                                  Add to cart
                                </Button>
                              </div>
                            </figcaption>
                          </figure>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious aria-label="Previous Conditioner products" />
                    <CarouselNext aria-label="Next Conditioner products" />
                  </Carousel>
                </div>
              </div>
            )}

            {categories['Hair Oil'] && (
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-center mb-8 text-primary">Hair Oil</h3>
                <div className="relative">
                  <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
                    <CarouselContent className="justify-center">
                      {categories['Hair Oil'].map((p) => (
                        <CarouselItem key={p.id} className="md:basis-1/2 lg:basis-full">
                          <figure className="p-4 border rounded-xl bg-card shadow-elev h-full flex flex-col hover:shadow-lg transition-shadow">
                            <div className="relative">
                              <Carousel className="w-full" opts={{ loop: true }}>
                                <CarouselContent>
                                  {p.images.map((imageSrc, index) => (
                                    <CarouselItem key={index}>
                                      <img src={imageSrc} alt={`${p.alt} - Image ${index + 1}`} loading="lazy" className="w-full h-[280px] object-contain rounded-md" />
                                    </CarouselItem>
                                  ))}
                                </CarouselContent>
                                <CarouselPrevious className="left-2" />
                                <CarouselNext className="right-2" />
                              </Carousel>
                              <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded-full">
                                {p.category}
                              </div>
                            </div>
                            <figcaption className="mt-4 flex-1 flex flex-col">
                              <div className="flex-1 cursor-pointer" onClick={() => navigate(`/product/${p.id}`)}>
                                <p className="font-medium text-lg hover:text-primary transition-colors">{p.name}</p>
                                <p className="text-sm text-muted-foreground mt-1">₹{p.price}</p>
                              </div>
                              <div className="space-y-2 mt-3">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  className="w-full"
                                  onClick={() => navigate(`/product/${p.id}`)}
                                >
                                  View Details
                                </Button>
                                <Button 
                                  variant="hero" 
                                  className="w-full"
                                  onClick={() => addItem({ id: p.id, name: p.name, price: p.price, image: p.images[0] })}
                                >
                                  Add to cart
                                </Button>
                              </div>
                            </figcaption>
                          </figure>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious aria-label="Previous Hair Oil products" />
                    <CarouselNext aria-label="Next Hair Oil products" />
                  </Carousel>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Render other categories normally */}
      {Object.entries(categories)
        .filter(([category]) => category !== 'Conditioner' && category !== 'Hair Oil')
        .map(([category, categoryProducts]) => (
          <div key={category} className="mb-16">
            <h3 className="font-display text-2xl md:text-3xl text-center mb-8 text-primary">{category}</h3>
            <div className="relative">
              <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
                <CarouselContent className="justify-center">
                  {categoryProducts.map((p) => (
                    <CarouselItem key={p.id} className="md:basis-1/2 lg:basis-1/2">
                      <figure className="p-4 border rounded-xl bg-card shadow-elev h-full flex flex-col hover:shadow-lg transition-shadow">
                        <div className="relative">
                          <Carousel className="w-full" opts={{ loop: true }}>
                            <CarouselContent>
                              {p.images.map((imageSrc, index) => (
                                <CarouselItem key={index}>
                                  <img src={imageSrc} alt={`${p.alt} - Image ${index + 1}`} loading="lazy" className="w-full h-[280px] object-contain rounded-md" />
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2" />
                            <CarouselNext className="right-2" />
                          </Carousel>
                          <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded-full">
                            {p.category}
                          </div>
                        </div>
                        <figcaption className="mt-4 flex-1 flex flex-col">
                          <div className="flex-1 cursor-pointer" onClick={() => navigate(`/product/${p.id}`)}>
                            <p className="font-medium text-lg hover:text-primary transition-colors">{p.name}</p>
                            <p className="text-sm text-muted-foreground mt-1">₹{p.price}</p>
                          </div>
                          <div className="space-y-2 mt-3">
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="w-full"
                              onClick={() => navigate(`/product/${p.id}`)}
                            >
                              View Details
                            </Button>
                            <Button 
                              variant="hero" 
                              className="w-full"
                              onClick={() => addItem({ id: p.id, name: p.name, price: p.price, image: p.images[0] })}
                            >
                              Add to cart
                            </Button>
                          </div>
                        </figcaption>
                      </figure>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious aria-label={`Previous ${category} products`} />
                <CarouselNext aria-label={`Next ${category} products`} />
              </Carousel>
            </div>
          </div>
        ))}
    </section>
  );
};
export default ProductShowcase;
