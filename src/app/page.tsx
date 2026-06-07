"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Programs",
          id: "#programs",
        },
        {
          name: "Impact",
          id: "#impact",
        },
        {
          name: "Team",
          id: "#team",
        },
        {
          name: "Partners",
          id: "#partners",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Donate Now",
        href: "#contact",
      }}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EnDZRM2s3ldyXP5iCntSJHgLYP/uploaded-1780805524350-8jqlrspv.jpg"
      logoAlt="Deep Roots Foundation Logo"
      brandName="Deep Roots Foundation"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "radial-gradient",
      }}
      title="Built on Deep Roots, Growing Strong Futures"
      description="Deep Roots Foundation is a non-profit organization dedicated to transforming lives through Education, IT & AI Technology, Healthcare, Sports, and Community Development. Our mission is to empower individuals, especially children, youth, women, and underprivileged communities, by providing access to knowledge, health services, technology, and opportunities for personal growth."
      tag="Empowering Communities"
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Learn More",
          href: "#about",
        },
        {
          text: "Donate Now",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EnDZRM2s3ldyXP5iCntSJHgLYP/uploaded-1780805524350-8jqlrspv.jpg?_wi=1",
          imageAlt: "Deep Roots Foundation Logo",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-using-digital-tablet_1301-5128.jpg",
          imageAlt: "Diverse community members smiling",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/video-chatting_1098-13314.jpg",
          imageAlt: "Video chatting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-female-colleagues-networking-touchpad_1262-3712.jpg",
          imageAlt: "Cheerful female colleagues networking on touchpad",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/paper-healthcare-wellness-senior-adult-concept_53876-123674.jpg",
          imageAlt: "Paper Healthcare Wellness Senior Adult Concept",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Trusted by communities worldwide"
    />
  </div>

  <div id="programs" data-section="programs">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Education Development",
          description: "Providing quality education, scholarship assistance, digital learning, career guidance, and vocational training to empower individuals.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-team-coworkers-working-project_273609-16265.jpg",
          imageAlt: "Children learning in a classroom",
          buttonIcon: "GraduationCap",
        },
        {
          title: "IT & AI Technology",
          description: "Promoting digital literacy, web design, software development, AI awareness, coding classes, and startup support for youth empowerment.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-graphic-designers-interacting-graph_1170-1084.jpg",
          imageAlt: "Youth collaborating on a tech project",
          buttonIcon: "Laptop",
        },
        {
          title: "Healthcare Development",
          description: "Improving community health through free medical camps, health awareness, blood donation, and mother & child healthcare programs.",
          imageSrc: "http://img.b2bpic.net/free-photo/general-practitioner-doing-checkup-visit-with-patient-wheelchair-consulting-old-man-with-chronic-disability-medic-doing-examination-with-wheelchair-user-suffering-from-impairment_482257-51200.jpg",
          imageAlt: "Doctor interacting with a patient",
          buttonIcon: "HeartPulse",
        },
        {
          title: "Sports & Fitness",
          description: "Encouraging grassroots sports, youth academies, fitness programs, school competitions, and talent identification for all age groups.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-trainer-talking-player_23-2149742089.jpg",
          imageAlt: "Children playing football",
          buttonIcon: "Footprints",
        },
        {
          title: "Community Development",
          description: "Fostering environmental awareness, women empowerment, youth leadership, disaster relief, skill development, and social welfare projects.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-gathering-together_23-2148729633.jpg",
          imageAlt: "Community members planting trees",
          buttonIcon: "Users",
        },
      ]}
      title="Our Core Areas of Impact"
      description="We believe that strong values and quality opportunities create a better future. Just as deep roots support a strong tree, our foundation supports communities with education, health, sports, and innovation."
      tag="Holistic Development"
      tagAnimation="slide-up"
    />
  </div>

  <div id="impact" data-section="impact">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Driving Lasting Change"
      tag="Our Achievements"
      tagAnimation="slide-up"
      metrics={[
        {
          id: "metric-1",
          value: "1000+",
          description: "Lives Positively Transformed Annually",
        },
        {
          id: "metric-2",
          value: "15+",
          description: "Core Programs & Initiatives Launched",
        },
        {
          id: "metric-3",
          value: "50+",
          description: "Strategic Partnerships & Collaborations",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      groups={[
        {
          id: "group-1",
          groupTitle: "Our Visionaries",
          members: [
            {
              id: "member-1",
              title: "mn.junaid",
              subtitle: "Founder & Chairman",
              detail: "A visionary leader passionate about social change and community empowerment.",
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-therapy-close-up_23-2148928794.jpg",
              imageAlt: "Portrait of mn.junaid, Founder & Chairman",
            },
            {
              id: "member-2",
              title: "Sophia Rodriguez",
              subtitle: "Board Member",
              detail: "Strategic advisor with expertise in non-profit management and program development.",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-close-window_1098-433.jpg",
              imageAlt: "Portrait of Sophia Rodriguez, Board Member",
            },
            {
              id: "member-3",
              title: "David Chen",
              subtitle: "Program Director",
              detail: "Oversees the execution of our core programs, ensuring maximum impact.",
              imageSrc: "http://img.b2bpic.net/free-photo/people-doing-volunteer-work-foodbank_23-2149012250.jpg",
              imageAlt: "Portrait of David Chen, Program Director",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EnDZRM2s3ldyXP5iCntSJHgLYP/uploaded-1780805524350-8jqlrspv.jpg?_wi=2",
          imageAlt: "mn junaid founder chairman professional portrait",
        },
      ]}
      title="Meet Our Leadership"
      description="Dedicated individuals guiding our mission to empower communities and build strong futures."
    />
  </div>

  <div id="partners" data-section="partners">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Global Health Initiative",
        "Tech for Good Alliance",
        "EduCare Foundation",
        "Youth Sports Collective",
        "Community Aid Network",
        "Government Education Dept.",
        "Local City Hospitals",
        "Innovate Solutions Inc.",
      ]}
      title="Our Valued Partners"
      description="Collaborating for a greater impact. We are proud to work with leading organizations across various sectors to achieve our mission."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "testimonial-1",
          title: "A Beacon of Hope",
          quote: "The education programs provided by Deep Roots Foundation transformed my life. I gained the skills and confidence needed to pursue my dreams.",
          name: "Sarah Johnson",
          role: "Scholarship Recipient",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-pointing-with-finger_1262-3108.jpg",
          imageAlt: "Portrait of Sarah Johnson",
        },
        {
          id: "testimonial-2",
          title: "Bridging the Digital Divide",
          quote: "Thanks to their IT & AI workshops, I'm now equipped for the digital age. This foundation truly empowers youth with future-ready skills.",
          name: "Michael Chen",
          role: "IT Workshop Participant",
          imageSrc: "http://img.b2bpic.net/free-photo/octogenarian-engineer-crypto-mining-farm-with-specialized-server-racks-using-blockchain-technology-fintech-expert-inspecting-asic-racks-solving-complex-computational-operations-data-center_482257-70453.jpg",
          imageAlt: "Portrait of Michael Chen",
        },
        {
          id: "testimonial-3",
          title: "Caring for Our Community",
          quote: "The free medical camps made essential healthcare accessible to my family. Deep Roots Foundation's commitment to health is truly invaluable.",
          name: "Emily Rodriguez",
          role: "Community Member",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-nurse-explaining-sickness-treatment-elderly-patient_482257-10173.jpg",
          imageAlt: "Portrait of Emily Rodriguez",
        },
        {
          id: "testimonial-4",
          title: "Fostering Young Talent",
          quote: "My child developed a passion for sports through their academies. It's more than just training; it's about building character and teamwork.",
          name: "David Kim",
          role: "Parent of Athlete",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-young-woman-taking-selfie_23-2148343487.jpg",
          imageAlt: "Portrait of David Kim",
        },
        {
          id: "testimonial-5",
          title: "Sustainable Community Growth",
          quote: "The environmental and empowerment programs have revitalized our neighborhood. Deep Roots Foundation truly understands community needs.",
          name: "Jessica Lee",
          role: "Community Leader",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-kids-woman-towel_23-2148996733.jpg",
          imageAlt: "Portrait of Jessica Lee",
        },
      ]}
      title="Voices of Impact"
      description="Hear from individuals and communities whose lives have been transformed by the dedication and support of Deep Roots Foundation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "What are Deep Roots Foundation's primary focus areas?",
          content: "Our primary focus areas include Education Development, IT & AI Technology Development, Healthcare Development, Sports & Fitness Development, and Community Development. We aim to create holistic impact across these sectors.",
        },
        {
          id: "faq-2",
          title: "How can I contribute to the foundation?",
          content: "You can contribute by volunteering your time, making a donation, or partnering with us. Please visit our Contact Us section to learn more about how you can support our initiatives.",
        },
        {
          id: "faq-3",
          title: "Are your programs only for children and youth?",
          content: "While we have a strong focus on children and youth, our programs also extend to women, underprivileged communities, and senior citizens, ensuring equal opportunities for learning, growth, and success for all age groups.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find answers to common questions about Deep Roots Foundation, our programs, and how you can get involved in our mission."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get in Touch"
      description="Connect with Deep Roots Foundation to learn more, volunteer, or partner with us. Your support and collaboration make a significant difference in building stronger communities."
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
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "subject",
          type: "text",
          placeholder: "Subject",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/friends-having-coffee-break_53876-30761.jpg"
      imageAlt="Diverse community members gathering"
      mediaAnimation="slide-up"
      mediaPosition="left"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EnDZRM2s3ldyXP5iCntSJHgLYP/uploaded-1780805524350-8jqlrspv.jpg"
      logoAlt="Deep Roots Foundation Logo"
      logoText="Deep Roots Foundation"
      copyrightText="© 2024 Deep Roots Foundation. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
