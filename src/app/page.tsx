"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="E-Commerce"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Future of Shopping"
      description="Experience curated products designed for the modern lifestyle. Quality and elegance, delivered."
      leftCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-futuristic-e-commerce-product-hero-ima-1774821729217-9c1f9bee.jpg",
          imageAlt: "Product 1",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-minimalist-product-display-for-a-premi-1774821726309-4a70df70.png?_wi=1",
          imageAlt: "Product 2",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/an-abstract-product-display-dark-aesthet-1774821727586-b8fca55d.png?_wi=1",
          imageAlt: "Product 3",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-high-end-product-display-macro-photogr-1774821725943-3c724091.png?_wi=1",
          imageAlt: "Product 4",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-conceptual-product-shot-dark-mode-high-1774821726266-75fb0cef.png?_wi=1",
          imageAlt: "Product 5",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-sleek-modern-electronic-device-display-1774821725698-5aaaa235.png",
          imageAlt: "Product 6",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-conceptual-product-shot-dark-mode-high-1774821726266-75fb0cef.png?_wi=2",
          imageAlt: "Product 5",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-high-end-product-display-macro-photogr-1774821725943-3c724091.png?_wi=2",
          imageAlt: "Product 4",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/an-abstract-product-display-dark-aesthet-1774821727586-b8fca55d.png?_wi=2",
          imageAlt: "Product 3",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-minimalist-product-display-for-a-premi-1774821726309-4a70df70.png?_wi=2",
          imageAlt: "Product 2",
        },
      ]}
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725382-74155b80.png",
          alt: "Customer 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725415-5695bec4.png",
          alt: "Customer 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725900-f5a13ac3.png",
          alt: "Customer 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725652-8abb8917.png",
          alt: "Customer 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725382-74155b80.png",
          alt: "Customer 5",
        },
      ]}
      avatarText="Trusted by 10,000+ satisfied customers"
      marqueeItems={[
        {
          type: "text",
          text: "Premium Quality",
        },
        {
          type: "text",
          text: "Fast Delivery",
        },
        {
          type: "text",
          text: "24/7 Support",
        },
        {
          type: "text",
          text: "Sustainable Design",
        },
        {
          type: "text",
          text: "Secure Checkout",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Brand",
          name: "Premium Headset",
          price: "$199",
          rating: 5,
          reviewCount: "120",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-studio-shot-of-a-high-qua-1774821726210-d93dead4.png",
        },
        {
          id: "p2",
          brand: "Brand",
          name: "Smart Watch",
          price: "$299",
          rating: 4,
          reviewCount: "85",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-minimalist-watch-on-a-dark-background--1774821725852-aa37022e.png",
        },
        {
          id: "p3",
          brand: "Brand",
          name: "Wireless Speaker",
          price: "$149",
          rating: 5,
          reviewCount: "210",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-high-end-tech-accessory-dark-backgroun-1774821725564-f9af6a07.png",
        },
      ]}
      title="Best Sellers"
      description="Explore our top rated selection."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Crafted for Excellence"
      description="We are dedicated to providing the highest quality products, ensuring every detail meets our standard of excellence."
      bulletPoints={[
        {
          title: "Quality Assured",
          description: "Rigorous testing for every item.",
        },
        {
          title: "Customer Centric",
          description: "Your satisfaction is our goal.",
        },
        {
          title: "Fast Shipping",
          description: "Reliable delivery, every time.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-team-working-on-a-product-1774821726229-71d474b0.png?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah",
          handle: "@sarah",
          testimonial: "Incredible products! The quality exceeds expectations.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725382-74155b80.png?_wi=1",
        },
        {
          id: "t2",
          name: "Mike",
          handle: "@mike",
          testimonial: "Fast shipping and great customer support.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725415-5695bec4.png",
        },
        {
          id: "t3",
          name: "Jane",
          handle: "@jane",
          testimonial: "The best shopping experience I've had online.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725900-f5a13ac3.png",
        },
        {
          id: "t4",
          name: "Alex",
          handle: "@alex",
          testimonial: "Will definitely recommend to friends.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725652-8abb8917.png",
        },
        {
          id: "t5",
          name: "Sam",
          handle: "@sam",
          testimonial: "Exquisite quality and elegant design.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-portrait-of-a-customer-1774821725382-74155b80.png?_wi=2",
        },
      ]}
      showRating={true}
      title="Loved by Thousands"
      description="See why our customers trust us for their daily essentials."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Need Help?"
      description="Get in touch with our team for any inquiries or support."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
      }}
      mediaAnimation="slide-up"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bdb2lu9scfuhAaYHA4b7IGidYM/a-professional-team-working-on-a-product-1774821726229-71d474b0.png?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="E-Commerce"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "Sale",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
