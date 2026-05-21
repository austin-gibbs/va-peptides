import type { Metadata } from "next";
import { Pill, PriceTag, Section, Stat } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "UI Kit",
  description: "Internal primitives canary route.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function KitPage() {
  return (
    <main className="bg-brand-cream pb-20">
      <Section
        eyebrow="Internal"
        title="Primitive Kit"
        intro="Canary page for M2 primitives before integrating across catalog routes."
      >
        <div className="space-y-12">
          <div className="space-y-4">
            <h3 className="font-display text-2xl text-brand-navy">Buttons</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Default</Button>
              <Button variant="gold">Gold</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-2xl text-brand-navy">Pills and Badges</h3>
            <div className="flex flex-wrap gap-3">
              <Pill>Membership</Pill>
              <Pill variant="secondary">Best seller</Pill>
              <Pill variant="outline">Education only</Pill>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Card Primitive</CardTitle>
                <CardDescription>
                  Shared rounded card style used across catalog routes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PriceTag priceUsd={299} supplyWeeks={12} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Stat Primitive</CardTitle>
              </CardHeader>
              <CardContent>
                <Stat value="13" label="Launch peptides in M1 catalog" />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-2xl text-brand-navy">Accordion</h3>
            <Card>
              <CardContent className="pt-4">
                <Accordion type="single" collapsible>
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What is this route for?</AccordionTrigger>
                    <AccordionContent>
                      It verifies base primitives before route-level assembly.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Is this public?</AccordionTrigger>
                    <AccordionContent>
                      No. It is noindex&apos;d and intentionally omitted from production navigation.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>
    </main>
  );
}
