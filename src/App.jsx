import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search, ChevronRight, Star, Shield, Truck, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function MotorcycleStore() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const brands = [
    { name: 'Alpinestars', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' },
    { name: 'Dainese', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' },
    { name: 'AGV', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' },
    { name: 'Shoei', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' },
    { name: 'REV\'IT', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' },
    { name: 'Sidi', logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop&auto=format' }
  ];

  const products = [
    {
      id: 1,
      name: 'Casco Integral AGV K6',
      price: 549.99,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&auto=format',
      rating: 4.8,
      reviews: 234,
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'Chaqueta Textil Alpinestars',
      price: 379.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&auto=format',
      rating: 4.9,
      reviews: 189,
      badge: 'Nuevo'
    },
    {
      id: 3,
      name: 'Guantes Dainese Carbon 3',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=400&h=400&fit=crop&auto=format',
      rating: 4.7,
      reviews: 156,
      badge: null
    },
    {
      id: 4,
      name: 'Botas Racing Sidi Mag-1',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&auto=format',
      rating: 4.9,
      reviews: 203,
      badge: 'Bestseller'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Garantía Certificada',
      description: '100% productos originales con garantía oficial'
    },
    {
      icon: Truck,
      title: 'Envío Gratis',
      description: 'En compras mayores a $100'
    },
    {
      icon: Phone,
      title: 'Asesoría Expert',
      description: 'Motociclistas ayudando a motociclistas'
    }
  ];

  const testimonials = [
    {
      name: 'Carlos M.',
      location: 'San Salvador',
      rating: 5,
      text: 'Excelente servicio, mi casco llegó en tiempo récord y la calidad es increíble.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format'
    },
    {
      name: 'Ana L.',
      location: 'Santa Tecla',
      rating: 5,
      text: 'La mejor tienda de accesorios para moto en El Salvador. Productos premium y atención personalizada.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format'
    }
  ];

  const addToCart = (product) => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-zinc-950/95 backdrop-blur-md z-50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-black text-xl transform -rotate-3">
                MG
              </div>
              <span className="text-2xl font-black tracking-tight">MOTOGEAR</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#productos" className="text-zinc-300 hover:text-white transition-colors font-medium">Productos</a>
              <a href="#marcas" className="text-zinc-300 hover:text-white transition-colors font-medium">Marcas</a>
              <a href="#ofertas" className="text-zinc-300 hover:text-white transition-colors font-medium">Ofertas</a>
              <a href="#contacto" className="text-zinc-300 hover:text-white transition-colors font-medium">Contacto</a>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button className="hidden md:block p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="relative p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                className="md:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
            <div className="px-4 py-6 space-y-4">
              <a href="#productos" className="block text-zinc-300 hover:text-white transition-colors font-medium">Productos</a>
              <a href="#marcas" className="block text-zinc-300 hover:text-white transition-colors font-medium">Marcas</a>
              <a href="#ofertas" className="block text-zinc-300 hover:text-white transition-colors font-medium">Ofertas</a>
              <a href="#contacto" className="block text-zinc-300 hover:text-white transition-colors font-medium">Contacto</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-zinc-950 to-zinc-950"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-orange-500/10 text-orange-400 px-4 py-2 rounded-full text-sm font-bold border border-orange-500/20">
                Nuevo en El Salvador
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Equípate para
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                la aventura
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 max-w-xl font-light leading-relaxed">
              Los mejores accesorios premium para motociclistas exigentes. Calidad certificada, envíos rápidos y asesoría experta.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/50 flex items-center justify-center">
                Ver Catálogo
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-zinc-700 hover:border-orange-500 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:bg-zinc-900">
                Contáctanos
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-8 pt-8 border-t border-zinc-800">
              <div>
                <div className="text-3xl font-black text-orange-500">5,000+</div>
                <div className="text-sm text-zinc-400 font-medium">Clientes Felices</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-500">15+</div>
                <div className="text-sm text-zinc-400 font-medium">Marcas Premium</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-500">4.9★</div>
                <div className="text-sm text-zinc-400 font-medium">Rating Google</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-3xl blur-2xl transform rotate-6"></div>
            <img 
              src="https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800&h=800&fit=crop&auto=format" 
              alt="Motociclista equipado" 
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover border border-zinc-800"
            />
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section id="marcas" className="py-16 px-4 bg-zinc-900/50 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-2">Distribuidores Oficiales</h2>
            <p className="text-2xl font-bold text-zinc-300">Las mejores marcas del mundo</p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {brands.map((brand, index) => (
              <div 
                key={index} 
                className="bg-zinc-800/50 hover:bg-zinc-800 rounded-xl p-6 transition-all hover:scale-105 border border-zinc-700/50 hover:border-orange-500/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[2/1] flex items-center justify-center">
                  <span className="text-zinc-400 font-bold text-sm">{brand.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-2">Lo más vendido</h2>
              <p className="text-4xl font-black">Productos destacados</p>
            </div>
            <button className="hidden md:flex items-center text-orange-500 hover:text-orange-400 font-bold group">
              Ver todo
              <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500/50 transition-all hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden aspect-square">
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                      {product.badge}
                    </span>
                  )}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2 group-hover:text-orange-400 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-orange-500 text-orange-500' : 'text-zinc-600'}`}
                          />
                        ))}
                      </div>
                      <span className="text-zinc-400">({product.reviews})</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                    <span className="text-2xl font-black text-orange-500">
                      ${product.price}
                    </span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-zinc-800 hover:bg-orange-500 p-3 rounded-lg transition-colors group/btn"
                    >
                      <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-orange-500/50 transition-all hover:shadow-xl hover:shadow-orange-500/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-2">Testimonios</h2>
            <p className="text-4xl font-black">Lo que dicen nuestros clientes</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-orange-500/50 transition-all"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-5 h-5 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>
                <p className="text-zinc-300 text-lg mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-orange-500"
                  />
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-zinc-400">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Recibe ofertas exclusivas
          </h2>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            Suscríbete a nuestro newsletter y recibe un 10% de descuento en tu primera compra
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Tu correo electrónico"
              className="flex-1 px-6 py-4 bg-zinc-900 border border-zinc-700 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
            />
            <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 whitespace-nowrap">
              Suscribirme
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-black text-xl transform -rotate-3">
                  MG
                </div>
                <span className="text-2xl font-black">MOTOGEAR</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Tu tienda #1 de accesorios premium para motocicletas en El Salvador.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Shop */}
            <div>
              <h3 className="font-bold text-lg mb-4">Tienda</h3>
              <ul className="space-y-3 text-zinc-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Cascos</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Chaquetas</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Guantes</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Botas</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Accesorios</a></li>
              </ul>
            </div>

            {/* Info */}
            <div>
              <h3 className="font-bold text-lg mb-4">Información</h3>
              <ul className="space-y-3 text-zinc-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Envíos y Devoluciones</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Garantía</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Política de Privacidad</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contacto</h3>
              <ul className="space-y-3 text-zinc-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span>San Salvador, El Salvador</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span>+503 2222-3333</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span>info@motogear.sv</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 text-sm">
            <p>© 2026 MotoGear. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-orange-500 transition-colors">Métodos de Pago</a>
              <a href="#" className="hover:text-orange-500 transition-colors">Mapa del Sitio</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
