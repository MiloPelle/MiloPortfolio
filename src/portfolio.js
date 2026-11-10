/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: true, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Milo Pelletier Portfolio",
  description:
    "Computer Engineering student at Georgia Tech building hardware from the ground up: FPGA processors, robot electrical systems, and custom PCs.",
  og: {
    title: "Milo Pelletier Portfolio",
    type: "website",
    url: "http://milopelle.github.io/",
  },
};

//Home Page
const greeting = {
  title: "Milo Pelletier",
  logo_name: "MiloPelletier",
  nickname: "MiloPelle",
  // Welcome statement shown on the home page (3-4 sentences)
  subTitle:
    "Welcome! I'm a Computer Engineering student at Georgia Tech who likes to understand how computers work all the way down to the wires. I spent four years as Electrical Lead on a FIRST Robotics team, and I'm now designing my own 8-bit processor on an FPGA. I'm looking for a Summer 2027 internship in embedded systems or computer architecture.",
  portfolio_repository: "https://github.com/MiloPelle/MiloPortfolio",
  githubProfile: "https://github.com/MiloPelle",
};

// About Me Page
// Each entry in `story` is one paragraph. Use the Elevator Pitch / Story-Driven
// Interviewing structure: hook -> what you did -> what you learned -> where you're going.
const aboutMe = {
  title: "About Me",
  subtitle: "The story behind the projects",
  profile_image_path: "", // e.g. "milo_headshot.jpg" in src/assets/images (leave "" to hide)
  pitch: "",
  story: [
    "Since I was young, I have always been interested in how computers work. I remember distinctly attempting to break open devices to see what made the machines work. Every time I did it I was always mesmerized by circuit boards. Ever since then, I have made it my mission to learn how to build these fascinating machines. However, I didn’t have the resources to jumpstart my education on this topic.",
    "Once I started high school, I could put one more step into my goal by joining my high school’s FIRST robotics team, G3 Robotics (1648). I joined as a freshman and by the end of high school I have spent four years improving the underrepresented electrical team. Eventually, I was elected as the head of the electrical team while becoming a very crucial part of the team. When I joined the team, the wiring was something that we had to remember off the top of our head, which was detrimental to our efficiency on the time. In result, I started planning the robot’s wring in cad & excel and set new standards for how wiring diagrams get updated.",
    "Outside of robotics, I was at the age where I can recognize the resources around me and start doing personal projects. In 2023 I wrote a Java program that analyzed stocks and pulled live stock data from the web. In 2026, I took my interests in computers a step further by building a desktop. I had to take account picking the parts for my own PC, assembled it, and stress-tested it: CPU and socket compatibility, power budgets, cooling, and cable management.",
    "My summer jobs I had in high school taught me lessons that are important to my interests but are not directly related. At King of Pops, I learned the importance of cleaning procedures and production efficiency. At Pelle Development, I had trained AI to become accurate at looking at construction bids and estimating costs, it now has an error percent of around 3.5%.",
    "At Georgia Tech, I could start gaining access to resources that allowed me to start building computers at the lowest levels.  In digital system design I learned how computers work at the transistor level and now I am putting that into practice by building an 8-bit CPU from scratch on an FPGA board, with my own ALU, registers, program counter, and control unit written in Verilog. Once I succeed at Georgia Tech, I plan to pursue a career in computer engineering by landing a job at AMD or Nvidia and possibly contributing to the advancement of computers by being a processor designer.",
    "Beyond engineering, I have interests in video games, and I am an avid listener to music.",
  ],
  quickFacts: [
    { label: "Major", value: "B.S. Computer Engineering, Georgia Tech" },
    { label: "Hometown", value: "Atlanta, GA" },
    { label: "Interests", value: "Embedded systems, computer architecture, FPGAs" },
    { label: "Seeking", value: "Summer 2027 internship or undergraduate research" },
  ],
};

// Career Goals Page
// Revisit your ECE Roadmap: long-term vision first, then the concrete steps.
const careerGoals = {
  title: "Career Goals",
  subtitle: "Where I'm headed and how I'll get there",
  vision:
    "In the long term, I want to design the hardware that other engineers build on, working as a computer architecture or embedded systems engineer on processors, SoCs, or the firmware that runs on them. I want to be the engineer who understands the system from the logic gates up to the software, and who leaves behind documentation that makes the whole team faster. As a job, I want to work at a semiconductor company like AMD or Nvidia.",
  goals: [
    {
      term: "Short-term",
      timeframe: "Fall 2026 – Summer 2027",
      title: "Build the foundation",
      steps: [
        "Finish my first year with strong grades in core ECE and math courses",
        "Complete my FPGA 8-bit computer and document it on this portfolio",
        "Join a hardware-focused student organization or VIP research team",
        "Apply for a Summer 2027 internship in embedded systems or computer architecture",
      ],
    },
    {
      term: "Mid-term",
      timeframe: "2027 – 2029",
      title: "Specialize and gain experience",
      steps: [
        "Specialize in the Computer Hardware & Emerging Architectures and System Architecture threads",
        "Take advanced courses in computer architecture, embedded systems, and VLSI design",
        "Complete at least two internships or co-ops at a semiconductor or hardware company",
        "Get involved in undergraduate research on processor or hardware design",
      ],
    },
    {
      term: "Long-term",
      timeframe: "2030 and beyond",
      title: "Design real hardware",
      steps: [
        "Graduate with a B.S. in Computer Engineering (expected May 2030)",
        "Start a full-time role in CPU/SoC design, verification, or embedded systems",
        "Consider an M.S. in ECE (for example through Georgia Tech's BS/MS program) to go deeper into architecture",
        "Grow into a role where I lead hardware design and mentor newer engineers",
      ],
    },
  ],
};

// Featured Projects (detailed write-ups)
// This list is designed to grow: add a new object for every project you want
// to feature. Each one gets its own page at /projects/<id>.
// Images go in src/assets/images/projects/ and are referenced by filename.
// Use `video` for a YouTube embed URL (https://www.youtube.com/embed/<id>) or "" to hide.
const featuredProjects = [
  {
    id: "discovery-project",
    title: "ECE Discovery Project: 8-bit FPGA Computer",
    badge: "Discovery Project Feature",
    course: "ECE 1100: ECE Discovery Practicum",
    date: "Fall 2026",
    team: "Milo Pelletier",
    myRole: "Hardware, Embedded Systems, Verilog",
    tools: ["Verilog", "Tang Nano 20K FPGA"],
    summary:
      "PLACEHOLDER",
    cover_image: "", // e.g. "discovery_cover.jpg"
    // At least 400 words total across these sections.
    sections: [
      {
        heading: "The Problem",
        paragraphs: [
          "PLACEHOLDER",
        ],
      },
      {
        heading: "The Process",
        paragraphs: [
          "PLACEHOLDER",
        ],
      },
      {
        heading: "The Outcome",
        paragraphs: [
          "PLACEHOLDER",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "PLACEHOLDER",
        ],
      },
    ],
    gallery: [
      // { src: "discovery_1.jpg", caption: "Our prototype on the bench (photo by me)" },
    ],
    video: "",
    links: [
      // { name: "Presentation Slides", url: "https://..." },
    ],
  },
];

const socialMediaLinks = [
  /* Your Social Media Link */
  {
    name: "Github",
    link: "https://github.com/MiloPelle",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/milo-pelletier-bb3108376/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "Email",
    link: "mailto:milopelle08@icloud.com",
    fontAwesomeIcon: "fa-envelope", // Reference https://fontawesome.com/icons/envelope?style=solid
    iconStyle: "fas", // solid style (envelope isn't a brand icon)
    backgroundColor: "#3693F3", // Reference https://simpleicons.org/?q=icloud
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/pelletiermilo/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    {
      title: "Hardware & Embedded Systems",
      imagePath: "embedded_systems_emblem.png",
      skills: [
        "⚡ Designing an 8-bit processor on an FPGA",
        "⚡ Electrical Lead for G3 Robotics: wire planning in CAD and standardized wiring diagrams",
        "⚡ Building Raspberry Pi projects, including a drone and a robot drivestation",
        "⚡ Picking compatible parts for, assembling, and stress-testing custom PCs",
      ],
      softwareSkills: [
        {
          skillName: "Raspberry Pi",
          fontAwesomeClassname: "simple-icons:raspberrypi",
          style: {
            color: "#A22846",
          },
        },
        {
          skillName: "FPGA",
          fontAwesomeClassname: "mdi:chip",
          style: {
            color: "#444444",
          },
        },
        {
          skillName: "PC Building",
          fontAwesomeClassname: "mdi:desktop-tower",
          style: {
            color: "#444444",
          },
        },
      ],
    },
    {
      title: "Java Software Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Built a stock analyzer in Java that pulls live price data from the web with JSoup",
        "⚡ Built an offline web browser that saves website data for use without internet",
        "⚡ Practicing data structures and algorithms in Java for CS 1332 at Georgia Tech",
      ],
      softwareSkills: [
        {
          skillName: "Java",
          fontAwesomeClassname: "logos:java",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: {
            color: "#181717",
          },
        },
        {
          skillName: "VS Code",
          fontAwesomeClassname: "logos:visual-studio-code",
          style: {
            backgroundColor: "transparent",
          },
        },
      ],
    },
    {
      title: "CAD & Design",
      imagePath: "caddesignimage.svg",
      imageStyle: { width: "50%" },
      skills: [
        "⚡ Modeling parts and assemblies in Onshape (advanced) and Fusion 360",
        "⚡ Planning robot wiring in CAD to keep G3 Robotics documentation accurate",
        "⚡ Creating and maintaining standardized wiring diagrams for the team",
      ],
      softwareSkills: [
        {
          skillName: "Onshape",
          imageSrc: "onshape.svg",
        },
        {
          skillName: "Fusion 360",
          fontAwesomeClassname: "simple-icons:autodesk",
          style: {
            color: "#0696D7",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: {
        color: "#F79F1B",
      },
      profileLink: "https://leetcode.com/u/CursedCoder_/",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Georgia Institute of Technology",
      subtitle: "Bachelor of Science in Computer Engineering",
      logo_path: "GaTech.png",
      alt_name: "GaTech",
      duration: "2026 - Present",
      descriptions: [
        "⚡ Expected graduation: Fall 2029",
        "⚡ I plan to specialize in 'Computer Hardware and Emerging Architectures' and 'System Architecture'",
        "⚡ Seeking a summer 2027 internship in embedded systems, or computer architecture. I am also open to research opportunities in these areas.",
      ],
      website_link: "https://www.gatech.edu/",
    },
    {
      title: "Midtown High School",
      subtitle: "Once known as Grady High School",
      logo_path: "MidtownHighSeal.png",
      alt_name: "Midtown High",
      duration: "2022 - 2026",
      descriptions: [
        "⚡ Electrical Lead for G3 Robotics (FIRST Robotics Competition team), 2022–2026: planned robot wiring in CAD and kept the team's wiring diagrams standardized and up to date.",
        "⚡ Graduated with a 4.3 GPA.",
        "⚡ Completed passion projects, including a Java stock analyzer (2023) and a custom-built PC (2026).",
      ],
      website_link: "https://midtown.atlantapublicschools.us/",
    },
  ],
};

const certifications = {
  certifications: [],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work and Leadership",
  description:
    "I've held summer jobs in construction estimating and food production, and spent four years as Electrical Lead on my high school's FIRST Robotics team. Each one taught me to work carefully, document my work, and improve how things get done.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Bid Creator",
          company: "Pelle Development Group",
          duration: "May 2026 - Aug 2026",
          location: "Atlanta, GA",
          description:
            "Interpreted construction drawings and developed cost estimates for buildout bids. Trained an AI model on data from 4 historical bids, refining its accuracy through iterative feedback to under ~3.5% error.",
          color: "#000000",
        },
        {
          title: "Production Team Member",
          company: "King of Pops",
          company_url: "https://www.kingofpops.com/",
          duration: "May 2025 - Aug 2025",
          location: "Atlanta, GA",
          description:
            "Streamlined cleaning procedures in a food production lab, improving efficiency. Maintained health standards by following sanitation code.",
          color: "#000000",
        },
      ],
    },
    {
      title: "Leadership & Activities",
      experiences: [
        {
          title: "Electrical Lead",
          company: "G3 Robotics (FRC)",
          duration: "Aug 2022 - May 2026",
          website_link: "https://www.g3robotics.com/",
          location: "Atlanta, GA",
          description:
            "Implemented wire planning in CAD software to improve documentation accuracy. Standardized wiring diagram updates to keep team documentation organized and current.",
          color: "#000000",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "From an 8-bit CPU on an FPGA to Java tools and robot wiring, these are the things I have built. Featured projects include full write-ups with photos; the cards below link to my code on GitHub.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "contactMail.png",
    description:
      "The best way to reach me is by email at milopelle08@icloud.com or on LinkedIn. I'm happy to talk about internships, research, robotics, or hardware projects.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I like to document some of my experiences in professional career journey as well as some technical knowledge sharing.",
    link: "", // add a blog URL to show this section
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "", // add a city/address to show this section
    locality: "Atlanta",
    country: "USA",
    region: "Georgia",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link: "",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  aboutMe,
  careerGoals,
  featuredProjects,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
