import { useNavigate } from 'react-router-dom'
import { 
  // ShoppingBag, // Commented out - Features section is hidden
  // Truck, // Commented out - Features section is hidden
  // Shield, // Commented out - Features section is hidden
  Star, 
  ArrowRight
} from 'lucide-react'
import { Button } from '../components/ui/Button'

// Commented out - Features section is hidden
// type Feature = {
//   icon: React.ReactNode
//   title: string
//   description: string
// }

type Testimonial = {
  name: string
  role: string
  content: string
  rating: number
}

// Commented out - Features section is hidden
// const features: Feature[] = [
//   {
//     icon: <ShoppingBag className="w-6 h-6" />,
//     title: 'Premium Quality',
//     description: 'Handpicked products that meet our high standards for quality and durability.',
//   },
//   {
//     icon: <Truck className="w-6 h-6" />,
//     title: 'Fast Shipping',
//     description: 'Get your orders delivered quickly with our reliable shipping partners.',
//   },
//   {
//     icon: <Shield className="w-6 h-6" />,
//     title: 'Secure Payment',
//     description: 'Your transactions are protected with industry-leading security measures.',
//   },
//   {
//     icon: <Star className="w-6 h-6" />,
//     title: 'Customer Satisfaction',
//     description: 'We guarantee your satisfaction or your money back, no questions asked.',
//   },
// ]

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Enthusiast',
    content: 'Fishooz has completely transformed my wardrobe. The quality is outstanding and the style is unmatched!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Style Blogger',
    content: 'As someone who reviews products regularly, I can confidently say Fishooz delivers exceptional value.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Loyal Customer',
    content: 'Fast shipping, great prices, and amazing customer service. Fishooz is my go-to for all my needs!',
    rating: 5,
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="w-full">
      <style>{`
        /* Responsive product grids - fill rows completely, center incomplete last row - ONLY for mobile/tablet */
        @media (max-width: 767px) {
          .product-grid-responsive {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.75rem;
          }
          .product-grid-responsive.grid-cols-2 > * {
            flex: 0 0 calc(50% - 0.375rem);
            max-width: calc(50% - 0.375rem);
          }
        }
        @media (min-width: 640px) and (max-width: 767px) {
          .product-grid-responsive {
            gap: 1rem;
          }
          .product-grid-responsive.grid-cols-2 > * {
            flex: 0 0 calc(33.333% - 0.667rem);
            max-width: calc(33.333% - 0.667rem);
          }
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-12 sm:py-16 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4 sm:mb-6">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173536/Fishooz_Logo_mxcwuy.png" 
                alt="Fishooz Logo" 
                className="h-12 sm:h-16 md:h-20 w-auto"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 px-2" style={{ color: '#0858c4' }}>
              MADE FOR FISHING
              <span className="block mt-1 sm:mt-2" style={{ fontSize: '50%', color: '#B05A8A' }}>NEW.DIFFERENT. VERY DIFFERENT.</span>
        </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Elevate your wardrobe with our curated collection of premium products. 
              Quality meets style in every piece.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button 
                onClick={() => {
                  const element = document.getElementById('product-catalog');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                size="lg"
                className="group"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={() => navigate('/about')} 
                variant="outline"
                size="lg"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Commented Out */}
      {/* <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#000000' }}>Why Choose Fishooz?</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              We're committed to providing you with the best shopping experience
        </p>
      </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-border bg-background hover:shadow-lg transition-all hover:scale-105 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#000000' }}>{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Product Catalog Section - Complete 2025 Product Line */}
      <section id="product-catalog" className="bg-white pt-12 sm:pt-16 md:pt-20 lg:pt-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
            Complete 2026 Product Line
          </h2>

          {/* DryRun Waterproof Series */}
          <div style={{ paddingTop: '30px', paddingBottom: '30px' }} className="sm:[paddingTop:40px] sm:[paddingBottom:40px]">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
              DryRun Waterproof Series
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-2 sm:gap-3 md:gap-6 justify-items-center" style={{ maxWidth: '100%' }}>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/DRS-MS-BLU_1_RT_SIDE_zwdavp.jpg" 
                  alt="Blue Deck Shoe" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Blue Deck Shoe</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/DRS-MS-GST_1_RT_SIDE_n9nskk.jpg" 
                  alt="Ghost Deck Shoe" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Ghost Deck Shoe</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/DRA-MA-SPL_1_RT_SIDE_kdcpuk.jpg" 
                  alt="Splotch Deck Shoe" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Splotch Deck Shoe</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/DRA-MA-BLU_1_RT_SIDE_t951df.jpg" 
                  alt="Blue Ankle Boot" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Blue Ankle Boot</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766007857/DRA-MA-GST_1_RT_SIDE_bvpfec.jpg" 
                  alt="Ghost Ankle Boot" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Ghost Ankle Boot</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/DRA-MA-SPL_1_RT_SIDE_kdcpuk.jpg" 
                  alt="Splotch Ankle Boot" 
                  className="w-full h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Splotch Ankle Boot</p>
              </div>
            </div>
          </div>

          {/* Men's Sunbrella® Canvas Series */}
          <div style={{ paddingTop: '30px', paddingBottom: '30px' }} className="sm:[paddingTop:40px] sm:[paddingBottom:40px]">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
              Men's Sunbrella® Canvas Series
            </h3>
            {/* Mobile/Tablet: Flexbox filling rows completely, centering incomplete last row */}
            <div className="product-grid-responsive grid-cols-2 md:hidden">
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-MLC-WHT_2_RT_SIDE_h1ma1r.jpg" 
                  alt="White Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MLC-BLK_2_RT_SIDE_y8d0ns.jpg" 
                  alt="Black Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MLC-NVY_2_RT_SIDE_aq6s9s.jpg" 
                  alt="Navy Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/SBR-MLC-SND_2_RT_SIDE_oaff1h.jpg" 
                  alt="Sand Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Sand Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-WHT_2_RT_SIDE_eaz4yk.jpg" 
                  alt="White Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766007914/SBR-MSO-BLK_2_RT_SIDE_imtsad.jpg" 
                  alt="Black Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-DNM_2_RT_SIDE_ybo27c.jpg" 
                  alt="Denim Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Slip-On</p>
              </div>
            </div>
            {/* Desktop: Split rows (4 + 3 centered) */}
            <div className="hidden md:block">
              <div className="grid grid-cols-4 gap-6 justify-items-center mb-6">
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-MLC-WHT_2_RT_SIDE_h1ma1r.jpg" 
                    alt="White Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MLC-BLK_2_RT_SIDE_y8d0ns.jpg" 
                    alt="Black Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MLC-NVY_2_RT_SIDE_aq6s9s.jpg" 
                    alt="Navy Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997458/SBR-MLC-SND_2_RT_SIDE_oaff1h.jpg" 
                    alt="Sand Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Sand Lace-Up</p>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-WHT_2_RT_SIDE_eaz4yk.jpg" 
                    alt="White Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Slip-On</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766007914/SBR-MSO-BLK_2_RT_SIDE_imtsad.jpg" 
                    alt="Black Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Slip-On</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-DNM_2_RT_SIDE_ybo27c.jpg" 
                    alt="Denim Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Slip-On</p>
                </div>
              </div>
            </div>
          </div>

          {/* Women's Sunbrella® Canvas Series */}
          <div style={{ paddingTop: '30px', paddingBottom: '30px' }} className="sm:[paddingTop:40px] sm:[paddingBottom:40px]">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
              Women's Sunbrella® Canvas Series
            </h3>
            {/* Mobile/Tablet: Flexbox filling rows completely, centering incomplete last row */}
            <div className="product-grid-responsive grid-cols-2 md:hidden">
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-WLC-WHT_2_RT_SIDE_aowe27.jpg" 
                  alt="White Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-WLC-BLK_2_RT_SIDE_cwpeib.jpg" 
                  alt="Black Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766008011/SBR-WLC-NVY_2_RT_SIDE_xa4yak.jpg" 
                  alt="Navy Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766007918/SBR-WLC-TEL_2_RT_SIDE_p5kovl.jpg" 
                  alt="Teal Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-WLC-WHT_2_RT_SIDE_aowe27.jpg" 
                  alt="White Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-WLC-BLK_2_RT_SIDE_cwpeib.jpg" 
                  alt="Black Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-DNM_2_RT_SIDE_ybo27c.jpg" 
                  alt="Denim Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Slip-On</p>
              </div>
            </div>
            {/* Desktop: Split rows (4 + 3 centered) */}
            <div className="hidden md:block">
              <div className="grid grid-cols-4 gap-6 justify-items-center mb-6">
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-WLC-WHT_2_RT_SIDE_aowe27.jpg" 
                    alt="White Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-WLC-BLK_2_RT_SIDE_cwpeib.jpg" 
                    alt="Black Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766008011/SBR-WLC-NVY_2_RT_SIDE_xa4yak.jpg" 
                    alt="Navy Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Lace-Up</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766007918/SBR-WLC-TEL_2_RT_SIDE_p5kovl.jpg" 
                    alt="Teal Lace-Up" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Lace-Up</p>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SBR-WLC-WHT_2_RT_SIDE_aowe27.jpg" 
                    alt="White Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>White Slip-On</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-WLC-BLK_2_RT_SIDE_cwpeib.jpg" 
                    alt="Black Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Slip-On</p>
                </div>
                <div className="flex flex-col items-center">
                  <img 
                    src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997459/SBR-MSO-DNM_2_RT_SIDE_ybo27c.jpg" 
                    alt="Denim Slip-On" 
                    className="w-full max-w-[300px] h-auto object-cover"
                  />
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Slip-On</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Section - Sunwashed Canvas Series */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          {/* Men's Sunwashed Canvas Series */}
          <div style={{ paddingTop: '30px', paddingBottom: '30px' }} className="sm:[paddingTop:40px] sm:[paddingBottom:40px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
              Men's Sunwashed Canvas Series
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 justify-items-center" style={{ maxWidth: '100%' }}>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SUN-MLC-TEL_2_RT_SIDE_xi3uih.jpg" 
                  alt="Teal Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766008178/SUN-MLC-GRY_2_RT_SIDE_lltka2.jpg" 
                  alt="Grey Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997460/SUN-MLC-NVY_2_RT_SIDE_uw1wox.jpg" 
                  alt="Navy Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766008177/SUN-MLC-BLK_2_RT_SIDE_exjnuc.jpg" 
                  alt="Black Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997461/SUN-MSO-TEL_2_RT_SIDE_rbp60f.jpg" 
                  alt="Teal Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997463/SUN-WSO-GRY_2_RT_SIDE_mlbfgi.jpg" 
                  alt="Grey Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997461/SUN-MSO-NVY_2_RT_SIDE_cbuikq.jpg" 
                  alt="Navy Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Navy Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997461/SUN-MSO-BLK_2_RT_SIDE_wbaayf.jpg" 
                  alt="Black Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Black Slip-On</p>
              </div>
            </div>
        </div>

          {/* Women's Sunwashed Canvas Series */}
          <div style={{ paddingTop: '30px', paddingBottom: '30px' }} className="sm:[paddingTop:40px] sm:[paddingBottom:40px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
              Women's Sunwashed Canvas Series
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 justify-items-center">
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997462/SUN-WLC-TEL_2_RT_SIDE_du0phl.jpg" 
                  alt="Teal Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766008828/SUN-WLC-DNM_2_RT_SIDE_zoigwt.jpg" 
                  alt="Denim Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997462/SUN-WLC-GRY_2_RT_SIDE_fykrlr.jpg" 
                  alt="Grey Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997462/SUN-WLC-CRL_2_RT_SIDE_wpzyjs.jpg" 
                  alt="Coral Lace-Up" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Coral Lace-Up</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997464/SUN-WSO-TEL_2_RT_SIDE_brazbz.jpg" 
                  alt="Teal Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Teal Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997462/SUN-WSO-DNM_2_RT_SIDE_gvnrxc.jpg" 
                  alt="Denim Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Denim Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997463/SUN-WSO-GRY_2_RT_SIDE_mlbfgi.jpg" 
                  alt="Grey Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Slip-On</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1765997462/SUN-WSO-CRL_2_RT_SIDE_w2dqvf.jpg" 
                  alt="Coral Slip-On" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center px-2" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Coral Slip-On</p>
              </div>
            </div>
        </div>
      </div>
      </section>

      {/* Fishooz Ultimate Fishing Sandal */}
      <section className="bg-white" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 750, color: '#9C3A6B' }}>
            Fishooz Ultimate Fishing Sandal
          </h2>
          {/* Mobile/Tablet: Single grid filling rows completely */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:hidden gap-3 sm:gap-4 justify-items-center">
            <div className="flex flex-col items-center">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                alt="Blue Marble" 
                className="w-full max-w-[200px] sm:max-w-[250px] h-auto object-cover"
              />
              <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Blue Marble</p>
            </div>
            <div className="flex flex-col items-center">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                alt="Grey Marble" 
                className="w-full max-w-[200px] sm:max-w-[250px] h-auto object-cover"
              />
              <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Marble</p>
            </div>
            <div className="flex flex-col items-center">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                alt="Moss Marble" 
                className="w-full max-w-[200px] sm:max-w-[250px] h-auto object-cover"
              />
              <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Moss Marble</p>
            </div>
            <div className="flex flex-col items-center">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                alt="Solid Grey" 
                className="w-full max-w-[200px] sm:max-w-[250px] h-auto object-cover"
              />
              <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Solid Grey</p>
            </div>
            <div className="flex flex-col items-center">
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                alt="Solid White" 
                className="w-full max-w-[200px] sm:max-w-[250px] h-auto object-cover"
              />
              <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Solid White</p>
            </div>
          </div>
          {/* Desktop: Split rows (3 + 2 centered) */}
          <div className="hidden md:block">
            <div className="flex flex-wrap justify-center gap-6 mb-6">
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                  alt="Blue Marble" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Blue Marble</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                  alt="Grey Marble" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Grey Marble</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                  alt="Moss Marble" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Moss Marble</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                  alt="Solid Grey" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Solid Grey</p>
              </div>
              <div className="flex flex-col items-center">
                <img 
                  src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173113/Moss_Marble_Sandal_xils4l.jpg" 
                  alt="Solid White" 
                  className="w-full max-w-[300px] h-auto object-cover"
                />
                <p className="mt-3 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Solid White</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-14 md:py-16 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">10K+</div>
              <div className="text-xs sm:text-sm md:text-base text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">90+</div>
              <div className="text-xs sm:text-sm md:text-base text-muted-foreground">Products</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">4.9</div>
              <div className="text-xs sm:text-sm md:text-base text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">24/7</div>
              <div className="text-xs sm:text-sm md:text-base text-muted-foreground">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#000000' }}>What Our Customers Say</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
              Don't just take our word for it
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#ffffff' }}>
              Ready to Elevate Your Style?
            </h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 px-4">
              Join thousands of satisfied customers and discover your perfect style today.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button 
                onClick={() => {
                  const element = document.getElementById('product-catalog');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                size="lg"
                variant="secondary"
                className="group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
              <Button 
                onClick={() => navigate('/login')} 
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Sign In
        </Button>
      </div>
          </div>
        </div>
      </section>
    </div>
  )
}
