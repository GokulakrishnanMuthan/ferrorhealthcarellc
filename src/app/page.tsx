import Hero from "@/components/Hero";
import ServiceGrid from "@/components/ServiceGrid";
import ProductShowcase from "@/components/ProductShowcase";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Statistics />
      <ServiceGrid />
      <ProductShowcase />
      <Testimonials />
      <ContactForm />
    </>
  );
}
