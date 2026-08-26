import PageHero from "@/components/sections/PageHero";
import Section from "@/components/sections/Section";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" subtitle="Recipes, stories and notes from our kitchen." />
      <Section subtitle="Placeholder page — content and design to be added." />
    </>
  );
}
