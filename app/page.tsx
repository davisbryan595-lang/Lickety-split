"use client"

import { useState } from "react"
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Wrench,
  Paintbrush,
  Zap,
  Droplet,
  Clock,
  Shield,
  DollarSign,
  Award,
  ChevronRight,
  Check,
} from "lucide-react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const services = [
    {
      icon: Clock,
      title: "General Home Repairs",
      items: ["Drywall fixes", "Door repairs", "Window seals", "Fixture installation"],
    },
    {
      icon: Clock,
      title: "Furniture Assembly",
      items: ["IKEA assembly", "Cabinets", "Shelving", "Deck assembly"],
    },
    {
      icon: Droplet,
      title: "Minor Plumbing Fixes",
      items: ["Leaky faucets", "Drain cleaning", "Pipe repair", "Toilet fixes"],
    },
    {
      icon: Zap,
      title: "Minor Electrical Work",
      items: ["Outlet installation", "Switch repair", "Light fixtures", "Ceiling fans"],
    },
    {
      icon: Paintbrush,
      title: "Painting & Wall Patching",
      items: ["Interior/exterior", "Drywall patching", "Texture work", "Caulking"],
    },
    {
      icon: Clock,
      title: "Emergency Same-Day Service",
      items: ["24/7 availability", "Quick response", "Emergency repairs", "No emergency fee"],
    },
  ]

  const whyChoose = [
    {
      icon: Clock,
      title: "Same-Day Service Available",
      description: "We understand emergencies. Call us and we'll get there fast.",
    },
    {
      icon: Shield,
      title: "Fully Insured & Background Checked",
      description: "Your peace of mind is our priority. Complete coverage on all work.",
    },
    {
      icon: DollarSign,
      title: "Flat-Rate Pricing – No Surprises",
      description: "Transparent quotes upfront. No hidden fees, no surprises at checkout.",
    },
    {
      icon: Award,
      title: "100% Satisfaction Guarantee",
      description: "If you're not satisfied, we'll make it right. That's our promise.",
    },
  ]

  const pricingTiers = [
    {
      name: "Basic Repairs",
      price: "$75",
      duration: "per hour",
      description: "Perfect for small fixes and maintenance",
      features: [
        "Drywall patching",
        "Door/window repairs",
        "Light fixture changes",
        "Minor plumbing fixes",
        "Furniture assembly",
      ],
      popular: false,
    },
    {
      name: "Premium Service",
      price: "$125",
      duration: "per hour",
      description: "More complex projects & faster response",
      features: [
        "All Basic Repairs included",
        "Painting & wall work",
        "Tile work",
        "Cabinet installation",
        "Priority scheduling",
        "Same-day availability",
      ],
      popular: true,
    },
    {
      name: "Full Project",
      price: "Custom",
      duration: "flat rate",
      description: "Complete renovation or large projects",
      features: [
        "Custom quote",
        "Project management",
        "All services available",
        "Guaranteed completion",
        "Waste removal included",
        "Post-project cleanup",
      ],
      popular: false,
    },
  ]

  const beforeAfterImages = [
    {
      id: 1,
      src: "/images/before-after-1.jpg",
      alt: "Kitchen cabinet repair and refinishing project",
    },
    {
      id: 2,
      src: "/images/before-after-2.jpg",
      alt: "Drywall repair and wall patching project",
    },
    {
      id: 3,
      src: "/images/before-after-3.jpg",
      alt: "Bathroom fixture installation and tiling",
    },
    {
      id: 4,
      src: "/images/before-after-4.jpg",
      alt: "Flooring repair and installation work",
    },
    {
      id: 5,
      src: "/images/before-after-5.jpg",
      alt: "Paint job and wall restoration project",
    },
    {
      id: 6,
      src: "/images/before-after-6.jpg",
      alt: "Door replacement and frame repair",
    },
    {
      id: 7,
      src: "/images/before-after-7.jpg",
      alt: "Deck assembly and outdoor furniture setup",
    },
    {
      id: 8,
      src: "/images/before-after-8.jpg",
      alt: "Electrical outlet installation and wiring",
    },
    {
      id: 9,
      src: "/images/before-after-9.jpg",
      alt: "Plumbing repair and faucet replacement",
    },
    {
      id: 10,
      src: "/images/before-after-10.jpg",
      alt: "Cabinet assembly and storage installation",
    },
    {
      id: 11,
      src: "/images/before-after-11.jpg",
      alt: "Kitchen countertop repair and finishing",
    },
    {
      id: 12,
      src: "/images/before-after-12.jpg",
      alt: "Full bathroom renovation and tile work",
    },
  ]

  const counties = ["Benton", "Coahoma", "DeSoto", "Marshall", "Tate", "Tunica"]

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-navy-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img
              src="/images/lickety-removebg-preview.png"
              alt="Lickety Split 662 Logo"
              className="h-10 w-10 animate-pulse"
              style={{
                animation: "pulse 7s cubic-bezier(0.4, 0, 0.6, 1) infinite",
              }}
            />
            <span className="text-yellow-400 font-bold text-lg hidden sm:inline">Lickety Split 662</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection("home")} className="text-white hover:text-yellow-400 transition">
              Home
            </button>
            <button onClick={() => scrollToSection("services")} className="text-white hover:text-yellow-400 transition">
              Services
            </button>
            {/* Added Pricing to nav */}
            <button onClick={() => scrollToSection("pricing")} className="text-white hover:text-yellow-400 transition">
              Pricing
            </button>
            <button onClick={() => scrollToSection("gallery")} className="text-white hover:text-yellow-400 transition">
              Gallery
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-white hover:text-yellow-400 transition">
              Contact
            </button>
          </div>

          {/* Call Button - Desktop */}
          <a
            href="tel:662-980-2609"
            className="hidden md:flex items-center gap-2 bg-yellow-400 text-navy-900 px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 transition"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-navy-800 px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-white hover:text-yellow-400 py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left text-white hover:text-yellow-400 py-2"
            >
              Services
            </button>
            {/* Added Pricing to mobile nav */}
            <button
              onClick={() => scrollToSection("pricing")}
              className="block w-full text-left text-white hover:text-yellow-400 py-2"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="block w-full text-left text-white hover:text-yellow-400 py-2"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-white hover:text-yellow-400 py-2"
            >
              Contact
            </button>
            <a
              href="tel:662-980-2609"
              className="block w-full text-center bg-yellow-400 text-navy-900 px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 transition"
            >
              Call 662-980-2609
            </a>
          </div>
        )}
      </nav>

      <section id="home" className="relative py-20 md:py-32 overflow-hidden">
        <img
          src="/images/hero-background.jpg"
          alt="Professional handyman workspace"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900 bg-opacity-70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          {/* Logo - Centerpiece */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div
                className="absolute inset-0 bg-yellow-400 opacity-20 rounded-full blur-3xl animate-pulse"
                style={{
                  animation: "pulse 7s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                }}
              ></div>
              <img
                src="/images/lickety-removebg-preview.png"
                alt="Lickety Split 662 Logo"
                className="h-32 w-32 md:h-48 md:w-48 relative z-10"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white drop-shadow-lg">LICKETY SPLIT 662</h1>

          <p className="text-2xl md:text-3xl text-yellow-400 font-semibold mb-8">Fast. Reliable. Done Right.</p>

          {/* Service Area Banner */}
          <div className="bg-yellow-400 text-navy-900 py-3 px-4 rounded-lg mb-12 inline-block font-bold text-sm md:text-base">
            <p className="flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5" />
              Serving All 6 Counties: {counties.join(" • ")}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-yellow-400 text-navy-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition transform hover:scale-105"
            >
              Get Free Quote
            </button>
            <a
              href="tel:662-980-2609"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 hover:text-navy-900 transition transform hover:scale-105"
            >
              Call 662-980-2609
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center mb-16">Our Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-navy-900 rounded-lg p-6 hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-yellow-400 p-3 rounded-lg">
                      <IconComponent className="h-6 w-6 text-navy-900" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900">{service.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {service.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-2 text-gray-700">
                        <ChevronRight className="h-4 w-4 text-yellow-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center mb-4">Transparent Pricing</h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto text-lg">
            No hidden fees. No surprises. Just honest, flat-rate pricing for quality work.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`rounded-xl overflow-hidden transition transform hover:scale-105 ${
                  tier.popular
                    ? "border-4 border-yellow-400 shadow-2xl scale-105 md:scale-100 md:z-10"
                    : "border-2 border-gray-200 shadow-lg"
                }`}
              >
                {tier.popular && (
                  <div className="bg-yellow-400 text-navy-900 py-2 text-center font-bold">MOST POPULAR</div>
                )}
                <div className={`${tier.popular ? "bg-navy-900" : "bg-gray-50"} p-8`}>
                  <h3 className={`text-2xl font-bold mb-2 ${tier.popular ? "text-yellow-400" : "text-navy-900"}`}>
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className={`text-4xl font-bold ${tier.popular ? "text-white" : "text-navy-900"}`}>
                      {tier.price}
                    </span>
                    <span className={`text-sm ${tier.popular ? "text-gray-300" : "text-gray-600"}`}>
                      {tier.duration}
                    </span>
                  </div>
                  <p className={`mb-8 text-sm ${tier.popular ? "text-gray-300" : "text-gray-600"}`}>
                    {tier.description}
                  </p>

                  <button
                    onClick={() => scrollToSection("contact")}
                    className={`w-full py-3 rounded-lg font-bold mb-8 transition ${
                      tier.popular
                        ? "bg-yellow-400 text-navy-900 hover:bg-yellow-300"
                        : "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
                    }`}
                  >
                    Get Quote
                  </button>

                  <div className="space-y-4">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <Check
                          className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                            tier.popular ? "text-yellow-400" : "text-navy-900"
                          }`}
                        />
                        <span className={`text-sm ${tier.popular ? "text-white" : "text-gray-700"}`}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-blue-50 border-l-4 border-yellow-400 p-8 rounded-lg">
            <h3 className="text-xl font-bold text-navy-900 mb-2">Not sure which service fits your needs?</h3>
            <p className="text-gray-700 mb-4">
              Call us now at 662-980-2609 for a free consultation. We'll assess your project and provide an accurate
              quote.
            </p>
            <a
              href="tel:662-980-2609"
              className="inline-block bg-yellow-400 text-navy-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300 transition"
            >
              Call Now for Free Quote
            </a>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center mb-4">Before & After</h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Check out some of our recent projects. Each job is completed with precision and care.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beforeAfterImages.map((image, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedImage(index)
                  setIsLightboxOpen(true)
                }}
                className="cursor-pointer group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition"
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition flex items-center justify-center">
                  <Wrench className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isLightboxOpen && selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full">
            <button onClick={() => setIsLightboxOpen(false)} className="absolute top-4 right-4 text-white text-3xl">
              ×
            </button>
            <img
              src={beforeAfterImages[selectedImage].src || "/placeholder.svg"}
              alt={beforeAfterImages[selectedImage].alt}
              className="w-full h-auto rounded-lg"
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : beforeAfterImages.length - 1)}
                className="bg-yellow-400 text-navy-900 px-6 py-2 rounded-lg font-bold hover:bg-yellow-300 transition"
              >
                ← Previous
              </button>
              <span className="text-white text-center flex-1 py-2">
                {selectedImage + 1} / {beforeAfterImages.length}
              </span>
              <button
                onClick={() => setSelectedImage(selectedImage < beforeAfterImages.length - 1 ? selectedImage + 1 : 0)}
                className="bg-yellow-400 text-navy-900 px-6 py-2 rounded-lg font-bold hover:bg-yellow-300 transition"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Why Choose Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center mb-16">Why Choose Lickety Split</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChoose.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div
                  key={index}
                  className="border-2 border-yellow-400 rounded-lg p-8 bg-gray-50 hover:shadow-lg transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-400 p-3 rounded-lg flex-shrink-0">
                      <IconComponent className="h-8 w-8 text-navy-900" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-navy-900 mb-2">{item.title}</h3>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center mb-4">Service Area</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We proudly serve all 6 counties in the Mississippi Delta region with fast, reliable service.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {counties.map((county) => (
              <div
                key={county}
                className="bg-navy-900 text-white p-6 rounded-lg text-center border-2 border-yellow-400 font-bold"
              >
                <MapPin className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
                {county} County
              </div>
            ))}
          </div>

          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d406882.1944372451!2d-90.61230214853295!3d34.66246699410452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m5!1i1610!4i805!8m2!4d-90.1!5d34.8!5e0!3m2!1sen!2sus!4v1701234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Get Your Free Quote</h2>
          <p className="text-center text-yellow-400 mb-12 text-lg">Contact us today and get started on your project</p>

          <div className="bg-white text-navy-900 rounded-lg p-8 md:p-12 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Your Address"
                  className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <select className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400">
                  <option>Select Service Needed</option>
                  <option>General Home Repairs</option>
                  <option>Furniture Assembly</option>
                  <option>Minor Plumbing Fixes</option>
                  <option>Minor Electrical Work</option>
                  <option>Painting & Wall Patching</option>
                  <option>Emergency Same-Day Service</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <select className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400">
                  <option>Best Time to Call</option>
                  <option>Morning (8am - 12pm)</option>
                  <option>Afternoon (12pm - 5pm)</option>
                  <option>Evening (5pm - 8pm)</option>
                  <option>Anytime</option>
                </select>
              </div>

              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                className="w-full border-2 border-navy-900 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-yellow-400 text-navy-900 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition transform hover:scale-105"
              >
                Send Message
              </button>
            </form>

            {/* Contact Info */}
            <div className="mt-12 pt-8 border-t-2 border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <a href="tel:662-980-2609" className="hover:text-yellow-400 transition">
                  <Phone className="h-8 w-8 mx-auto mb-2 text-navy-900" />
                  <p className="font-bold">662-980-2609</p>
                  <p className="text-sm text-gray-600">Call us 24/7</p>
                </a>
                <a href="mailto:licketysplit662@gmail.com" className="hover:text-yellow-400 transition">
                  <Mail className="h-8 w-8 mx-auto mb-2 text-navy-900" />
                  <p className="font-bold">licketysplit662@gmail.com</p>
                  <p className="text-sm text-gray-600">Email us anytime</p>
                </a>
                <div>
                  <MapPin className="h-8 w-8 mx-auto mb-2 text-navy-900" />
                  <p className="font-bold">6 County Service Area</p>
                  <p className="text-sm text-gray-600">DeSoto, Marshall & More</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <img src="/images/lickety-removebg-preview.png" alt="Lickety Split 662 Logo" className="h-8 w-8" />
              <p className="font-bold">© 2025 Lickety Split 662. All rights reserved.</p>
            </div>
            <a href="tel:662-980-2609" className="text-yellow-400 hover:text-yellow-300 font-bold">
              Call: 662-980-2609
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Call Button */}
      <a
        href="tel:662-980-2609"
        className="fixed bottom-8 right-8 bg-yellow-400 text-navy-900 rounded-full p-4 shadow-lg hover:bg-yellow-300 transition transform hover:scale-110 z-40"
        title="Call Lickety Split 662"
      >
        <Phone className="h-6 w-6" />
      </a>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  )
}
