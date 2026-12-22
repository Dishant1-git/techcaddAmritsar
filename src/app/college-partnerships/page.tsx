import type { Metadata } from "next";
import { site } from "@/lib/content";
import CollegeHero from "@/components/college/CollegeHero";
import CollegeUniversities from "@/components/college/CollegeUniversities";
import CollegeIntro from "@/components/college/CollegeIntro";
import CollegeWhyMatters from "@/components/college/CollegeWhyMatters";
import CollegeProgrammes from "@/components/college/CollegeProgrammes";
import CollegeProcess from "@/components/college/CollegeProcess";
import CollegeMou from "@/components/college/CollegeMou";
import CollegeInstitutions from "@/components/college/CollegeInstitutions";
import CollegeLeader from "@/components/college/CollegeLeader";
import CollegeBenefits from "@/components/college/CollegeBenefits";
import CollegePartnerCta from "@/components/college/CollegePartnerCta";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: `College Partnerships — techcadd ${site.city}`,
  description: `Industrial training, internships, campus workshops, faculty development, placement drives and MoU-based collaboration, planned with your institution by techcadd ${site.city}.`,
  alternates: { canonical: "/college-partnerships" },
};

export default function CollegePartnershipsPage() {
  return (
    <>
      <CollegeHero />
      <CollegeUniversities />
      <CollegeIntro />
      <CollegeWhyMatters />
      <CollegeProgrammes />
      <CollegeProcess />
      <CollegeMou />
      <CollegeInstitutions />
      <CollegeLeader />
      <CollegeBenefits />
      <CollegePartnerCta />
      <FinalCta />
    </>
  );
}
