import PageHero from "@/components/sections/PageHero";
import Section from "@/components/sections/Section";

export const metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <PageHero title="Cart" subtitle="Your basket." />
      <Section subtitle="Placeholder page — content and design to be added." />
    </>
  );
}
