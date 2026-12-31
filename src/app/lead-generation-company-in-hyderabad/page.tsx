import type { Metadata } from "next";
import CityLeadGenTemplate from "@/components/CityLeadGenTemplate";

export const metadata: Metadata = {
  title: "Top Lead Generation Company in Hyderabad | DemandFluence",
  description:
    "B2B lead generation services in Hyderabad for IT, SaaS, life sciences, and enterprise businesses across HITEC City, Gachibowli, and Financial District.",
};

export default function HyderabadLeadGenPage() {
  return (
    <CityLeadGenTemplate
      city="Hyderabad"
      heroTitle="B2B Lead Generation in Hyderabad"
      heroIntro="Are you a B2B business struggling to connect with decision-makers and generate meaningful opportunities amid Hyderabad's fast-moving B2B market? We help businesses move from random pitching to targeted prospecting."
      heroImage="/images/lead-gen-hyderabad.jpg"
      highlights={[
        "Targeted Lead Generation",
        "Decision Maker Engagement",
        "Hyderabad Wide Expertise",
        "Sales Focused Results",
      ]}
      unlockHeading="Unlock More Value from Hyderabad's B2B Market"
      unlockCopy="Leverage our B2B lead generation services in Hyderabad backed by deep market research, targeted outreach, personalized messaging, and verified data to build a stronger, conversion-ready sales pipeline."
      pipelineHeading="Scale Your Business with Leads Worth Pursuing"
      pipelineCopy="A full pipeline doesn't necessarily mean quality prospects or more revenue. At DemandFluence, our B2B lead generation services in Hyderabad focus on creating meaningful opportunities aligned with your ideal customer profile."
      benefits={[
        {
          title: "New Market Expansion",
          description:
            "Our targeted campaigns help you establish conversations with potential buyers before your competitors.",
        },
        {
          title: "Lower Your Cost Per Qualified Lead",
          description:
            "Reap more value for every rupee invested by refining targeting and outreach to improve commercial efficiency.",
        },
        {
          title: "Create More Revenue Opportunities",
          description:
            "We create a stronger flow of qualified prospects who can move further into your sales pipeline and convert.",
        },
        {
          title: "Spend Less Time Chasing Leads",
          description:
            "Our experts connect you with relevant prospects through a targeted strategy so your sales team focuses on closing.",
        },
        {
          title: "Improve Campaign Performance",
          description:
            "Our B2B lead generation agency in Hyderabad focuses on relevance, engagement, and opportunity quality—not superficial numbers.",
        },
        {
          title: "Get Ahead in Complex Buying Cycles",
          description:
            "Identify and engage key stakeholders earlier in multi-stakeholder B2B buying journeys before competitors enter the dialogue.",
        },
      ]}
      audienceHeading="We Understand Your Audience to Generate Better Leads for You!"
      audienceCopy="Effective B2B lead generation in Hyderabad requires more than mass emails or generic campaigns. Our experts align audience research, targeting, personalized messaging, and outreach to connect you with the decision-makers who matter."
      audienceCta="Explore How Our Lead Generation Process Works"
      whyHeading="Why Does Your Business Need Professional B2B Lead Generation in Hyderabad?"
      whyCopy="Hyderabad offers exceptional growth across HITEC City, Gachibowli, Genome Valley, Financial District, and Kondapur—attracting technology, SaaS, life sciences, and enterprise leaders."
      whyBullets={[
        "Personalized campaigns to generate meaningful conversations",
        "Focused approach to identify the right accounts",
        "Content to reach the right decision-makers and nurture real interest",
        "Expert understanding of the market and audience targeting",
        "Strategic multi-channel outreach",
        "Building a more relevant sales pipeline",
      ]}
      aiCopy="Finding high-intent prospects across a competitive market takes precision. We use AI strategically to strengthen audience discovery, intent analysis, and predictive lead scoring."
    />
  );
}
