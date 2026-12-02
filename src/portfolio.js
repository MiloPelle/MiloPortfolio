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
    "Once I started high school, I could put one more step into my goal by joining my high school’s FIRST robotics team, G3 Robotics (1648). I joined as a freshman and by the end of high school I had spent four years improving the underrepresented electrical team. Eventually, I was elected as the head of the electrical team while becoming a very crucial part of the team. When I joined the team, the wiring was something that we had to remember off the top of our head, which was detrimental to our efficiency as a team. As a result, I started planning the robot’s wiring in CAD & Excel and set new standards for how wiring diagrams get updated.",
    "Outside of robotics, I was at the age where I could recognize the resources around me and start doing personal projects. In 2023 I wrote a Java program that analyzed stocks and pulled live stock data from the web. In 2026, I took my interests in computers a step further by building a desktop. I picked the parts for my own PC, assembled it, and stress-tested it, taking into account CPU and socket compatibility, power budgets, cooling, and cable management.",
    "The summer jobs I had in high school taught me lessons that are important to my interests but are not directly related. At King of Pops, I learned the importance of cleaning procedures and production efficiency. At Pelle Development, I trained an AI to accurately read construction bids and estimate costs; it now has an error rate of around 3.5%.",
    "At Georgia Tech, I could start gaining access to resources that allowed me to start building computers at the lowest levels. In digital system design I learned how computers work at the transistor level and now I am putting that into practice by building an 8-bit CPU from scratch on an FPGA board, with my own ALU, registers, program counter, and control unit written in Verilog. Once I succeed at Georgia Tech, I plan to pursue a career in computer engineering by landing a job at AMD or Nvidia and possibly contributing to the advancement of computers by being a processor designer.",
    "Beyond engineering, I have interests in video games, and I am an avid listener to music.",
  ],
  quickFacts: [
    { label: "Major", value: "B.S. Computer Engineering, Georgia Tech" },
    { label: "Hometown", value: "Atlanta, GA" },
    {
      label: "Interests",
      value: "Embedded systems, computer architecture, FPGAs",
    },
    {
      label: "Seeking",
      value: "Summer 2027 internship or undergraduate research",
    },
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
    tools: [
      "Verilog",
      "Sipeed Tang Nano 20K FPGA",
      "Gowin EDA",
      "Icarus Verilog",
      "WSL",
      "VS Code",
      "Git & GitHub",
      "HDLBits",
      "Onshape",
    ],
    summary:
      "I designed an 8-bit CPU from scratch in Verilog, tested every part in simulation, and ran it on a Tang Nano 20K FPGA, where it runs a counting program on the board's LEDs.",
    cover_image: "", // e.g. "discovery_cover.jpg" (a photo of the board counting)
    // At least 400 words total across these sections.
    sections: [
      {
        heading: "The Problem",
        paragraphs: [
          "I've always wanted to know how CPUs and GPUs actually work, and for my Discovery Project I wanted to build something, not research or compare products. I thought about a stream deck / macro pad and a PC hardware monitor display, but I kept coming back to designing my own hardware on an FPGA, a chip you can rewire with code.",
          "My first pitch was big: a 32-bit RISC-V CPU plus a simple GPU that drew text over HDMI, with a terminal so I could type commands from my laptop and see the results on a monitor. The long-term dream was to boot a stripped-down Linux on a CPU I designed myself. I also planned a breadboard I/O panel, measuring the clock with an oscilloscope or logic analyzer, and a 3D-printed enclosure designed in Onshape.",
          'My peer leader sent that pitch back as it was too ambitious. I hadn\'t written much Verilog yet. So I rescoped to a simple 8-bit CPU modeled on the SAP-1 ("Simple As Possible") educational computer, with UART output as a stretch goal and RISC-V, the GPU, and Linux saved for later. I resubmitted the new pitch in early October. The question became: can I design a working CPU out of individual logic blocks and get it running on real hardware by the end of the semester?',
        ],
      },
      {
        heading: "The Process",
        paragraphs: [
          { type: "subheading", text: "Learning Verilog" },
          "Before touching the board, I worked through HDLBits problem sets: wires and gates, vectors, module hierarchy, adders, always blocks, case statements, and how to avoid accidentally creating latches. I wrote all my code in VS Code with AI autocomplete turned off, because the point was for me to actually learn to write hardware.",
          { type: "subheading", text: "One module at a time" },
          "I built the CPU in small pieces, each in its own numbered experiment folder, and tested each one before moving on:",
          {
            type: "list",
            items: [
              "01 LED counter: My first Verilog module. I utilized the 6 LEDs on the board to count up to some number. I also learned how to manipulate clock speeds so the counting would be visible to the human eye.",
              "02 Step button: one LED change per button press, which took a two-flip-flop synchronizer, a debouncer (about every 20 ms), and an edge detector.",
              "03 ALU: an 8-bit adder-subtractor built from eight 1-bit adder-subtractors, with carry and zero flags. Subtraction uses two's complement. This was my first testbench using Icarus Verilog.",
              "04 Register: an 8-bit register with reset and load enable, used three times in the CPU (A, B, and OUT).",
              "05 Program counter: a 4-bit counter that can reset, increment, or load a jump address.",
              "06 Memory: 16 bytes of RAM preloaded from a .hex program file. Instructions and data share the same memory.",
              "07 Instruction register: holds the current instruction and splits it into a 4-bit opcode and a 4-bit operand.",
              "08 Datapath/CPU: This part is where I connect all of the previous modules together.",
              "09 Control unit: the CPU's brain, which drives the datapath through a fetch-decode-execute cycle.",
            ],
          },
          { type: "subheading", text: "Putting the CPU together" },
          "Once every part worked, I copied them into one cpu folder, renamed everything to a consistent and generic naming scheme, and re-ran every testbench to make sure nothing broke. Then I designed the instruction set. Each instruction is one byte: a 4-bit opcode followed by a 4-bit operand, which is either a memory address or a small number.",
          {
            type: "table",
            headers: ["Opcode", "Instruction", "What it does"],
            rows: [
              ["0", "NOP", "Do nothing"],
              ["1", "LDA addr", "Load A with the value stored at that address"],
              ["2", "LDI n", "Load A with the number itself"],
              [
                "4",
                "ADD addr",
                "A = A + memory value (updates carry and zero flags)",
              ],
              ["5", "SUB addr", "A = A − memory value (updates flags)"],
              ["8", "STA addr", "Store A into memory"],
              ["A", "JMP addr", "Jump to that instruction"],
              ["B", "JC addr", "Jump only if the carry flag is set"],
              ["C", "JZ addr", "Jump only if the zero flag is set"],
              ["E", "OUT", "Copy A to the output register (the LEDs)"],
              ["F", "HLT", "Stop the CPU"],
            ],
          },
          "In the datapath, two multiplexers route the data. The address mux chooses whether memory looks at the program counter (to fetch an instruction) or at the instruction's operand (to read or write data). The A-mux chooses whether register A loads from memory, the ALU, or the operand.",
          {
            type: "image",
            src: "cpu_block_diagram.svg",
            caption:
              "Module-level block diagram of my CPU: every Verilog module and the wires that connect them (click to open full size)",
          },
          "Before writing the control unit, I drove every control signal by hand in a testbench, one clock tick at a time, to run a three-instruction program: LDA 14, ADD 15, OUT. The output was 0a in hex, which is 7 + 3 = 10. Doing it by hand is how I figured out exactly which signals each instruction needs on each step. As you could imagine, this is a slow task.",
          "Then I wrote the control unit, the CPU's brain. A step counter moves each instruction through a fetch step (read the instruction at the program counter, load it into the instruction register, advance the program counter) and then one or two execute steps. A decoder turns the opcode and step number into control signals. JC and JZ only jump when their flag is set, and HLT freezes the step counter.",
          { type: "subheading", text: "Running it on the board" },
          "A top module connects the CPU to the board's real pins: the 27 MHz clock, a reset button, and the 6 LEDs. At full speed the CPU would finish its program in microseconds, so I added a clock enable: a counter sends a one-clock pulse every 0.5 seconds, and the control unit only takes a step on that pulse. Everything still runs on one real clock, which is the correct FPGA practice instead of building a homemade slow clock.",
        ],
      },
      {
        heading: "Problems Along the Way",
        paragraphs: [
          "Most of my time went into debugging, and almost every bug taught me something:",
          {
            type: "list",
            items: [
              "Button bounce: releasing the button caused double presses. Fixed with a synchronizer, debouncer, and edge detector.",
              "Width mismatches: Some variables/wires need more than 1 bit and Verilog doesn't warn you if you don't declare them properly. I learned to declare every width carefully.",
              "Stale simulations: after a failed compile, the simulator ran the old compiled file, so results didn't match my code. Now I delete the old file and check for compile errors first.",
              "Unknown values: a missing reset in a testbench made every register x (unknown).",
              "Typos: I would often misspell variable names or wire modules incorrectly; even these small errors can mess up the entire design.",
              "A frozen program counter: a leftover enable input on the program counter was never connected, so it never moved. I found it by running the actual files and tracing the signal.",
              '"Nothing is happening": Sometimes programs that utilize LEDs don\'t show any output. This had to do with the fact that the LEDs are active low and some binary numbers are not visible on six LEDs.',
              "Reset polarity: I had to check on the real board which way the reset button reads.",
            ],
          },
        ],
      },
      {
        heading: "The Outcome",
        paragraphs: [
          "The CPU works. In simulation it passed the add test (7 + 3 = 0a) and ran a counter program: load 0, then loop through output, add 1, jump out when the carry flag is set, and jump back. It counted up, the carry flag triggered the exit on overflow, and HLT stopped the CPU, which proved that loops and conditional jumps work.",
          "On the real board, the LEDs count up in binary at about one count every 4.5 seconds, since each loop is 9 steps at 0.5 seconds per step. The board only has 6 LEDs, so they show the lower 6 bits and wrap around 4 times before the CPU reaches 255 and halts.",
          "Compared to my pitch, I reached the core goal, a CPU I designed running on real hardware, but not everything. I started the 3D-printed enclosure in Onshape using the board's 3D model, but I put it aside to focus on getting the CPU working, and I haven't measured the clock with an oscilloscope yet. UART output, my stretch goal, is still future work. Looking back, changing the scope was the right call: learning Verilog, building each part, and debugging real hardware took up most of the time this semester.",
        ],
      },
      {
        heading: "ECE Skills I Gained",
        paragraphs: [
          {
            type: "list",
            items: [
              "Hardware description in Verilog: modules, wires vs. registers, combinational vs. clocked logic, and generate loops.",
              "Digital logic design: full adders, ripple carry, two's complement subtraction, multiplexers, registers, and flags.",
              "Computer architecture: fetch, decode, and execute, instruction set design, datapath vs. control unit, and memory.",
              "Verification: writing testbenches, simulating with Icarus Verilog, reading waveforms, and debugging unknown (x) values.",
              "FPGA workflow: synthesis, place and route, pin constraint files, I/O voltage standards, and programming a board.",
              "Real-hardware problems: button bounce, synchronizing outside signals, active-low LEDs, and clock enables instead of divided clocks.",
              "Tools: Git and GitHub, WSL, and Onshape.",
            ],
          },
        ],
      },
      {
        heading: "Final Thoughts",
        paragraphs: [
          "By the end of this project, I was proud of what I completed. Even though I did not complete the final part of the project, which was designing a case for the FPGA board, I was still satisfied with the work I had done on the programming side as that was the primary objective for this project. This project gave me more interest in the thread I had initially considered diving into: Computer Hardware and Emerging Architectures. While designing the 8-bit processor, my ambition towards my goal of designing a new innovative processor was rekindled with stronger kindling.",
          "One of the main things I learned during this experience that I will take to other designs or extensions to this project is to be deliberate and careful when writing designs and code. Throughout the project, there were fatal errors that had a root cause of spelling errors or many standards that I had not accounted for and learned when designing.",
          "I have given thought to extending this project for either a future project or simply as a passion project. When I do make an extension to this project, I hope to give my processor the ability to write to a terminal and a more ambitious goal is to design a GPU to complement the CPU. Overall, I really enjoyed this project and hope to have exciting projects in the future like what I had done for this project over the last three months.",
        ],
      },
    ],
    gallery: [
      {
        src: "board_counting.mp4",
        caption:
          "My CPU running the counter program on the Tang Nano 20K, counting in binary on the LEDs (video by me)",
      },
      {
        src: "enclosure_cad.png",
        caption:
          "The enclosure I started in Onshape around the board's 3D model (unfinished)",
      },
      {
        src: "waveform.png",
        caption:
          "Simulation waveform from my CPU testbench, showing the clock, control signals, and register values over time",
        wide: true,
      },
    ],
    // A local file in src/assets/images/projects/ (e.g. "board_counting.mp4")
    // or a YouTube embed URL. Leave "" to hide.
    video: "",
    videoCaption: "My CPU counting in binary on the board's LEDs (video by me)",
    links: [
      {
        name: "Source Code on GitHub",
        url: "https://github.com/MiloPelle/fpga-computer",
      },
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
