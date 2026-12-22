/**
 * Copy and data for /college-partnerships.
 *
 * Written for an institution's placement or training cell, not a student —
 * the vocabulary (cohort, mandated hours, MoU) and the CTAs (call, send an
 * enquiry) both assume the reader is deciding on behalf of a department.
 */

import { site } from "./content";

/* ------------------------------------------------------------------ hero */

export const collegeHero = {
  eyebrow: "College Partnerships",
  headingPre: "College Partnerships at",
  headingBold: site.name,
  tagline: "Bridging Academia and Industry. Building Future-Ready Professionals.",
  body: "Structured industrial training, internships, expert-led workshops, technical seminars, faculty engagement, collaborative projects and placement initiatives, planned with your institution.",
  primaryCta: { label: `Partner with ${site.name}`, href: "#enquire" },
  secondaryCta: { label: "Explore Collaboration Opportunities", href: "#programmes" },
  stats: [
    { value: "2016", label: "Working with institutions since" },
    { value: "10,000+", label: "Students trained" },
    { value: "50+", label: "Courses and tracks" },
    { value: "7", label: "Partnership formats" },
  ],
};

/* ------------------------------------------------------------ universities */

export const universities = {
  eyebrow: "Students from the region's leading universities",
  body: `Learners from top universities across Punjab and Himachal Pradesh build industry skills with ${site.name}.`,
  items: [
    { code: "NIT", place: "Jalandhar", name: "Dr B R Ambedkar National Institute of Technology" },
    { code: "CGC", place: "Punjab", name: "Chandigarh Group of Colleges" },
    { code: "CGC", place: "Landran", name: "Chandigarh Group of Colleges" },
    { code: "CU", place: "Gharuan, Mohali", name: "Chandigarh University" },
    { code: "CGC", place: "Jhanjeri", name: "Chandigarh Group of Colleges" },
    { code: "CT", place: "Ludhiana", name: "CT University" },
    { code: "LPU", place: "Phagwara", name: "Lovely Professional University" },
    { code: "GNA", place: "Phagwara", name: "GNA University" },
    { code: "HPTU", place: "Hamirpur", name: "Himachal Pradesh Technical University" },
    { code: "IKGPTU", place: "Kapurthala", name: "I.K. Gujral Punjab Technical University" },
    { code: "CUP", place: "Bathinda", name: "Central University of Punjab" },
  ],
};

/* ------------------------------------------------------------------ intro */

export const programmeIntro = {
  eyebrow: "The College Partnership Programme",
  heading: "Connecting the classroom with the workplace",
  paragraphs: [
    `The future of education depends on how effectively academic knowledge connects with practical industry experience. At ${site.name}, we believe that meaningful collaboration between educational institutions and the technology industry can help students develop relevant skills, explore professional opportunities and prepare for the demands of a rapidly evolving workplace.`,
    "Our College Partnership Programme is designed to strengthen the relationship between colleges, universities and industry through structured industrial training, internships, expert-led workshops, technical seminars, faculty engagement, collaborative projects and placement initiatives.",
    "We work with educational institutions to explore programmes aligned with their academic schedules, departmental requirements, student interests and evolving industry expectations.",
  ],
  founded: "2016",
  foundedBody: `Founded in 2016 by Mr. Gourav Gupta, ${site.name} is a technology education and skill-development organisation focused on practical learning, emerging technologies and career-oriented training. Through institutional collaborations, we aim to complement academic education with opportunities for students to understand how technology is applied in professional environments.`,
  quoteLabel: "Our shared objective",
  quote: "Connect what students learn in the classroom with what they need to apply in their careers.",
};

/* ---------------------------------------------------------- why it matters */

export const whyItMatters = {
  eyebrow: "Why it matters",
  heading: "Why Industry–Academia Collaboration Matters",
  body: "Academic institutions build the foundations of knowledge, critical thinking and professional development. Industry engagement can complement this foundation by helping students understand current technologies, practical workflows, workplace expectations and the application of their learning.",
  lead: `Through structured collaboration, ${site.name} seeks to support institutions in:`,
  items: [
    {
      title: "Enhancing practical learning",
      body: "Connecting academic concepts with exercises, projects and real-world applications.",
    },
    {
      title: "Developing industry-relevant skills",
      body: "Introducing students to technologies, tools and professional practices relevant to their chosen fields.",
    },
    {
      title: "Strengthening career readiness",
      body: "Supporting aptitude preparation, communication skills, technical assessments and interview readiness.",
    },
    {
      title: "Encouraging innovation",
      body: "Creating opportunities for students to explore ideas, solve problems and develop technology-based projects.",
    },
    {
      title: "Supporting faculty development",
      body: "Facilitating industry interaction and knowledge-sharing around emerging tools and practices.",
    },
    {
      title: "Building stronger institutional connections",
      body: "Establishing a framework for continued engagement between academic departments and industry professionals.",
    },
  ],
  closing: "Our approach is collaborative: each initiative is planned with the participating institution so that its scope, delivery method and learning objectives are clear.",
};

/* -------------------------------------------------------------- programmes */

export type CollegeProgramme = {
  title: string;
  paragraphs: string[];
  /** Named sub-options, e.g. the two internship lengths. */
  options?: { title: string; body: string }[];
  list?: { label: string; items: string[] };
  /** Small print under the list: eligibility, approvals, guarantees. */
  note?: string;
};

export const programmes = {
  eyebrow: "What we offer",
  heading: "Our College Partnership Programmes",
  body: "Seven formats, each scoped with the institution before it begins.",
  items: [
    {
      title: "Industrial Training and Internships",
      paragraphs: [
        `Practical training can help students connect their academic knowledge with the expectations of professional work. ${site.name} works with institutions to explore structured training opportunities aligned with eligible students' academic requirements and learning objectives.`,
        "Depending on the programme, training may include hands-on assignments, project work, mentorship, assessment and feedback. Delivery may take place at agreed operational facilities or through mutually approved online, hybrid or practical-learning formats.",
      ],
      options: [
        {
          title: "Six-Week Industrial Internship",
          body: "Designed for eligible pre-final-year students, subject to the institution's curriculum and agreed programme structure.",
        },
        {
          title: "Six-Month Industrial Training",
          body: "A structured option for eligible students, typically in their final year, to develop technical capabilities through guided practice and project-oriented learning.",
        },
      ],
      note: "The duration, eligibility, curriculum, delivery location and assessment requirements are confirmed with the participating institution before commencement.",
    },
    {
      title: "Campus Workshops and Technical Seminars",
      paragraphs: [
        "Technology evolves quickly, and students benefit from opportunities to explore emerging tools and industry applications beyond their regular coursework.",
        `${site.name} can collaborate with colleges to conduct expert-led sessions, technical seminars and hands-on workshops covering relevant subjects such as:`,
      ],
      list: {
        label: "Workshop subjects",
        items: [
          "Artificial Intelligence and Generative AI",
          "AI tools and emerging technology applications",
          "Data Science and Data Analytics",
          "Cybersecurity and ethical digital practices",
          "Programming and Software Development",
          "Web Development and Full Stack Technologies",
          "Cloud Computing and DevOps",
          "Digital Marketing and Search Engine Optimisation",
          "Creative technologies and digital design",
        ],
      },
      note: "Sessions can be adapted to the participating department, student level, learning objectives and available time.",
    },
    {
      title: "Campus Placement Drives and Career Readiness",
      paragraphs: [
        "A successful transition from education to employment requires preparation, communication and an understanding of recruitment expectations.",
        `${site.name} can collaborate with institutional Training & Placement cells to explore campus recruitment activities and pre-placement initiatives.`,
      ],
      list: {
        label: "Possible activities",
        items: [
          "Pre-placement talks and company introductions",
          "Aptitude and technical preparation",
          "Resume and portfolio guidance",
          "Interview preparation",
          "Employer interaction and recruitment drives",
          "Communication and professional-readiness sessions",
          "Sharing relevant job descriptions and eligibility criteria",
          "Feedback and coordination throughout agreed recruitment activities",
        ],
      },
      note: "Recruitment participation depends on available opportunities, employer requirements and candidate eligibility. Placement assistance and recruitment activities do not constitute a guarantee of employment.",
    },
    {
      title: "Faculty Development and Industry Interaction",
      paragraphs: [
        "Faculty members play an essential role in preparing students for professional careers. Continued engagement with industry practices can help academic teams explore evolving tools, workflows and technical requirements.",
        `Through mutually planned initiatives, ${site.name} can support:`,
      ],
      list: {
        label: "Faculty initiatives",
        items: [
          "Expert sessions for teaching staff",
          "Industry-oriented workshops",
          "Discussions on emerging technology trends",
          "Practical demonstrations of relevant tools",
          "Knowledge-sharing around current development practices",
          "Dialogue on curriculum relevance and skill requirements",
        ],
      },
      note: "The aim is to strengthen the connection between academic delivery and practical applications while respecting each institution's curriculum and academic responsibilities.",
    },
    {
      title: "Industrial Visits and Workplace Exposure",
      paragraphs: [
        "Where feasible and mutually approved, industrial visits and guided interactions can help students understand professional environments, technology workflows, team responsibilities and workplace expectations.",
        "These activities may introduce students to the practical context behind the concepts they study and encourage more informed career decisions.",
      ],
      note: "All visits are subject to operational availability, safety requirements, institutional approval and agreed arrangements.",
    },
    {
      title: "Collaborative Projects, Hackathons and Innovation Initiatives",
      paragraphs: [
        "Students benefit from opportunities to apply their knowledge to challenges that require research, collaboration, creativity and technical execution.",
        `${site.name} and participating institutions can explore collaborative initiatives such as:`,
      ],
      list: {
        label: "Collaborative initiatives",
        items: [
          "Technical bootcamps",
          "Hackathons and student competitions",
          "Capstone and project-based learning",
          "Collaborative certification programmes",
          "Technology demonstrations and innovation sessions",
          "Consultancy or problem-solving projects, where mutually agreed",
          "Mentorship for student-led technology initiatives",
          "Digital, social and technology-oriented projects of mutual interest",
        ],
      },
      note: "The scope, supervision, intellectual property arrangements and expected deliverables should be agreed upon before a collaborative project begins.",
    },
    {
      title: "Certification and Student Assessment",
      paragraphs: [
        `Where included in an agreed programme, ${site.name} can provide structured learning activities, performance assessment, feedback and completion certificates for students who fulfil the applicable requirements.`,
        "The programme design may include:",
      ],
      list: {
        label: "Programme design",
        items: [
          "Defined learning objectives",
          "Practical exercises and project submissions",
          "Mentor-led guidance",
          "Performance reviews and feedback",
          "Attendance or participation requirements",
          "Completion criteria and certificate issuance",
        ],
      },
      note: "Certificates are issued according to the agreed programme requirements and successful completion criteria. Any academic credit, university recognition or external accreditation must be confirmed separately with the relevant institution or authority.",
    },
  ] satisfies CollegeProgramme[],
};

/* ----------------------------------------------------------------- process */

export const howItWorks = {
  eyebrow: "How it works",
  heading: `The ${site.name}–College Collaboration Framework`,
  body: "Our partnership approach is built around shared responsibilities and clear communication.",
  steps: [
    {
      number: "01",
      title: "Understand the Institution's Needs",
      body: "We begin by discussing the institution's departments, student groups, academic calendar, skill-development objectives and intended outcomes.",
    },
    {
      number: "02",
      title: "Define the Programme",
      body: "The scope, duration, delivery mode, training content, assessment requirements, responsibilities and applicable costs are discussed and documented.",
    },
    {
      number: "03",
      title: "Agree on the Collaboration",
      body: "Where both parties decide to proceed, the proposed activities and commitments are formalised through an appropriate agreement or Memorandum of Understanding (MoU).",
    },
    {
      number: "04",
      title: "Deliver the Agreed Activities",
      body: `The institution and ${site.name} coordinate the programme, student participation, training arrangements, faculty interaction and operational requirements.`,
    },
    {
      number: "05",
      title: "Review Progress and Outcomes",
      body: "Both parties can review participation, student feedback, project progress and programme outcomes to identify opportunities for improvement and future collaboration.",
    },
  ],
  closing: "This structured approach supports transparency and helps ensure that expectations are established before activities begin.",
};

/* --------------------------------------------------------------------- mou */

export const mou = {
  eyebrow: "Memorandum of Understanding",
  heading: "A Framework for Collaboration",
  body: `An MoU can provide a formal framework for collaboration between ${site.name} and an educational institution. Its purpose is to establish shared objectives, responsibilities and the scope of agreed initiatives.`,
  disclaimer: "The final provisions depend on the MoU signed by both parties. An MoU does not, by itself, guarantee internships, employment, funding or academic credit unless those commitments are explicitly agreed upon in the relevant terms.",
  lead: "Depending on the institution's requirements and the final agreement, an MoU may cover:",
  items: [
    "Industry–institute collaboration for skill development",
    "Six-week internships and six-month industrial training",
    "Student mentorship, practical projects and performance feedback",
    "Guest lectures, seminars and technical workshops",
    "Campus recruitment and placement-related activities",
    "Faculty–industry interaction",
    "Industrial visits and workplace exposure",
    "Collaborative certification programmes, hackathons and technical bootcamps",
    "Innovation, consultancy and mutually agreed projects",
    "Coordination, progress reviews and continuous improvement",
    "Confidentiality and responsible handling of shared information",
    "Agreement duration, termination and dispute-resolution procedures",
  ],
};

/* ------------------------------------------------------------ institutions */

export const institutions = {
  eyebrow: "Institutions we work with",
  heading: "Institutional Collaboration and Academic Engagement",
  body: `${site.name} values meaningful engagement with educational institutions across Punjab and neighbouring regions. Through workshops, technical sessions, training initiatives and institutional discussions, we aim to support opportunities for students to explore practical applications of their education.`,
  items: [
    { name: "RIMT University", place: "Mandi Gobindgarh" },
    { name: "Sant Baba Bhag Singh University", place: "Khiala, Jalandhar" },
    { name: "Chandigarh Group of Colleges", place: "Landran" },
    { name: "Lyallpur Khalsa College Technical Campus", place: "Jalandhar" },
    { name: "KMV College", place: "Jalandhar" },
    { name: "Trinity Institute of Management and Technology", place: "Jalandhar" },
    { name: "Amritsar Group of Colleges", place: "Amritsar" },
    { name: "Doaba Group of Colleges", place: "Kharar" },
    { name: "Universal Group of Institutions", place: "Lalru" },
    { name: "Ram Devi Jindal Group of Institutions", place: "Bassi" },
    { name: "Pyramid College of Business & Technology", place: "Phagwara" },
    { name: "Shree Hanumat Institute of Management and Technology", place: "Phagwara" },
    { name: "Shri Guru Nanak Dev Academy", place: "Jhunir, Mansa" },
  ],
  recordsLead: "Our institutional engagement records include names such as:",
  records: [
    "Amritsar Group of Colleges",
    "CT Group of Institutions",
    "GNA University",
    "Guru Nanak Dev Engineering College",
    "IKG Punjab Technical University",
    "Lovely Professional University",
    "RIMT University",
    "SLIET",
    "Sukhjindra College",
  ],
  closing: "The nature and scope of engagement can differ by institution and activity. We believe that long-term academic collaboration is built through clear commitments, meaningful learning activities and regular communication—not simply through displaying institutional names.",
};

/* ------------------------------------------------------------------ leader */

export const collegeLeader = {
  name: "Ms. Asmita Sehgal",
  role: `Senior Manager, ${site.name}`,
  photo: "/images/teamsimages/asmita-sehgal.jpg",
  heading: "Connecting Colleges with Industry",
  subheading: "Institutional Collaboration Through Leadership, Communication and Trust",
  paragraphs: [
    "Strong college partnerships require more than a signed agreement. They depend on understanding academic priorities, coordinating people and programmes, maintaining communication and helping both sides work towards shared objectives.",
    `Ms. Asmita Sehgal, Senior Manager, ${site.name}, plays an important role in institutional engagement, serving as a key link between ${site.name} and its partner colleges. Her role connects institutional discussions with programme coordination, student-development initiatives and opportunities for collaboration between academia and industry.`,
    "From initial conversations with college representatives to coordinating proposed workshops, training initiatives and institutional activities, this relationship-focused approach helps bring academic requirements and practical skill-development opportunities into alignment. Her work reflects the importance of communication, coordination, relationship management and collaborative leadership in building sustainable institutional partnerships.",
  ],
  womenHeading: "Women Empowering the Future of Education and Industry",
  womenParagraphs: [
    `At ${site.name}, women's participation in management and marketing is an important part of building a more inclusive professional environment. Ms. Sehgal's role highlights how women contribute to institutional relationships, strategic coordination, business development and the expansion of educational opportunities.`,
    "Her example reinforces a broader principle: leadership is not defined by a job title alone. It is demonstrated through responsibility, the ability to build trust, the confidence to take initiative and the commitment to help others progress.",
    `By recognising women's contributions across management, institutional engagement and marketing, ${site.name} seeks to encourage an environment where talent, capability and leadership can develop without being limited by gender stereotypes.`,
  ],
  quoteLabel: "A Thought from Ms. Asmita Sehgal",
  quote: "When education meets opportunity, potential becomes progress. And when women are trusted to lead, they do more than open doors—they help create a future where more people can walk through them.",
};

/* ---------------------------------------------------------------- benefits */

export const whyTechcadd = {
  eyebrow: `Why ${site.name}`,
  heading: `Why Colleges Choose to Explore Collaboration with ${site.name}`,
  body: `A useful institutional partnership should be aligned with the college's academic priorities and the needs of its students. Through agreed programmes, ${site.name} aims to offer institutions the following.`,
  items: [
    "Access to industry-oriented training initiatives",
    "Opportunities for students to apply academic concepts",
    "Expert-led technical sessions and workshops",
    "Structured internship and industrial-training options",
    "Support for placement-readiness initiatives",
    "Opportunities for faculty-industry engagement",
    "Collaborative projects and innovation activities",
    "A framework for reviewing and improving programme outcomes",
  ],
  closing: `The specific activities, resources and deliverables depend on the agreement between the institution and ${site.name}.`,
};

/* --------------------------------------------------------------- partner cta */

export const partnerCta = {
  eyebrow: "Partner with us",
  heading: "Let's Build a Stronger Industry–Academia Connection",
  paragraphs: [
    `Whether your institution is planning industrial training for a student cohort, a technical workshop, a faculty development session, a campus recruitment initiative or a broader academic collaboration, ${site.name} welcomes a conversation about your requirements.`,
    "We encourage college principals, placement officers, Heads of Departments, faculty coordinators and institutional management teams to connect with us to explore a suitable collaboration model.",
  ],
  formHeading: `Discuss Your College Partnership with ${site.name}`,
  formBody: "Share your institution's name, department, expected student participation, preferred programme and academic timeline. Our team can use this information to discuss the next steps and prepare a proposal for consideration.",
  primaryCta: { label: `Call ${site.phone}`, href: site.phoneHref },
  secondaryCta: { label: "Send an enquiry", href: "/contact" },
  contact: {
    name: "Ms. Asmita Sehgal",
    role: `Senior Manager, ${site.name}`,
    email: site.email,
    phone: site.phone,
    phoneHref: site.phoneHref,
  },
};
