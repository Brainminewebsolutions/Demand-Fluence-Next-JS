import type { Metadata } from "next";
import CityLeadGenTemplate from "@/components/CityLeadGenTemplate";

export const metadata: Metadata = {
  title: "B2B Lead Generation Company in Chennai | DemandFluence",
  description:
    "Strategic B2B lead generation services in Chennai for IT, SaaS, manufacturing, and enterprise companies across OMR, Guindy, TIDEL Park, and Sriperumbudur.",
};

export default function ChennaiLeadGenPage() {
  return (
    <CityLeadGenTemplate
      city="Chennai"
      heroTitle="B2B Lead Generation in Chennai"
      heroIntro="Chennai is a major hub for IT and manufacturing businesses. We help B2B companies turn outreach into genuine conversations with the right decision-makers."
      heroImage="/images/lead-gen-chennai.webp"
      highlights={[
        "Strategic Lead Generation",
        "Right Prospect Targeting",
        "Conversion Focused Approach",
        "Chennai Wide Reach",
      ]}
      unlockHeading="Unlock More Business Opportunities with DemandFluence"
      unlockCopy="Leverage our lead generation services in Chennai combining extensive market research, strategic targeted outreach, personalized messaging, and intelligent data to create stronger sales pipelines."
      pipelineHeading="Build a Better Pipeline with Leads That Move Your Business Forward"
      pipelineCopy="Often businesses see leads flowing in—only to realize they are just contacts, not real opportunities. At DemandFluence, we adopt a focused approach that builds a pipeline supporting sustainable revenue growth."
      benefits={[
        {
          title: "Geographical Expansion",
          description:
            "Reach the right companies across Chennai and new markets with focused B2B lead-generation campaigns.",
        },
        {
          title: "Lower Your Acquisition Costs",
          description:
            "Don't drain your marketing budget on generic outreach—generate high-value prospects that curb acquisition costs.",
        },
        {
          title: "Drive Revenue Growth",
          description:
            "Connect your sales team with prospects relevant to your offerings and with stronger potential to become customers.",
        },
        {
          title: "Reduce Time Spent Chasing Leads",
          description:
            "Let your sales team focus on closing deals while we filter and qualify prospects before they enter your pipeline.",
        },
        {
          title: "Improve Campaign Performance",
          description:
            "Refine targeting and messaging to continuously improve the outcome and ROI of your campaigns.",
        },
        {
          title: "Create Opportunities Earlier",
          description:
            "Reach relevant stakeholders and decision-makers across complex B2B buying journeys before competitors capture their attention.",
        },
      ]}
      audienceHeading="We Understand Your Audience. So, You Get Better Opportunities"
      audienceCopy="Every industry, company, and buyer behaves differently. As a strategic B2B lead generation agency in Chennai, DemandFluence builds audience-focused campaigns around your ideal customer profile, business goals, and market opportunities."
      audienceCta="Explore How We Generate Better B2B Opportunities"
      whyHeading="Why Chennai Businesses Need Professional B2B Lead Generation"
      whyCopy="Chennai offers strong potential across IT, SaaS, manufacturing, automotive, logistics, healthcare, fintech, and professional services—spanning OMR, Guindy, Ambattur Industrial Estate, Chennai One IT SEZ, TIDEL Park, and Sriperumbudur."
      whyBullets={[
        "Personalized outreach tailored to Chennai's IT & industrial decision-makers",
        "Account-focused prospecting across OMR, Guindy, and enterprise corridors",
        "Verified contact data to eliminate wasted sales calls",
        "Consistent B2B appointment setting with qualified buyers",
        "Transparent reporting and continuous campaign optimization",
      ]}
      aiCopy="We combine human research with AI-supported audience segmentation, cross-platform intent signals, and predictive lead scoring so your team connects with high-intent Chennai buyers first."
      faqs={[
        {
          q: "Why do businesses struggle with B2B lead generation in Chennai?",
          a: "Cutting through competition requires a focused, personalized, and well-structured campaign that reaches the right B2B decision-makers.",
        },
        {
          q: "Why should I choose a B2B Lead Generation Company in Chennai?",
          a: "A localized agency understands Chennai's business ecosystem, helping you target relevant industries, companies, and decision-makers across OMR, Guindy, and industrial hubs.",
        },
        {
          q: "Which industries can benefit from B2B lead generation?",
          a: "IT, SaaS, manufacturing, automotive, logistics, healthcare, fintech, and consulting all benefit from targeted B2B lead-gen campaigns.",
        },
        {
          q: "Do you also help startups generate leads?",
          a: "Yes. We support startups as well as established enterprises in generating qualified leads and driving pipeline opportunities.",
        },
        {
          q: "Can you help businesses target areas such as OMR and Guindy?",
          a: "Yes. We customize campaigns for companies across OMR, Guindy, TIDEL Park, and Sriperumbudur, crafting tailored outreach for each decision-maker.",
        },
        {
          q: "How does AI improve B2B lead generation?",
          a: "AI enhances audience segmentation, intent analysis, lead prioritization, and campaign optimization when backed by verified data.",
        },
      ]}
    />
  );
}
