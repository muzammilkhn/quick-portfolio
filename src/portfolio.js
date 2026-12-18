/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Muzammil",
  title: "Hi all, I'm Muzammil",
  subTitle: emoji(
    "Turning coffee ☕ into high-performance mobile apps and intelligent AI agents. Flutter Engineer × Agentic AI Developer with 7+ years of battle-tested experience."
  ),
  resumeLink: "https://drive.google.com/file/d/1N6JW5PViGU1UWRqNIu-PynRln7xmWFLs/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  linkedin: "https://www.linkedin.com/in/muhammad-muzammil-046957176/",
  github: "https://github.com/muzammilkhn",
  gmail: "mzmkhn123@gmail.com",
  medium: "https://medium.com/@mmuzammilkhan",
  stackoverflow: "https://stackoverflow.com/users/14542093/muhammad-muzammil",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "A CRAZY SOFTWARE ENGINEER BUILDING MOBILE APPS, TRAINING AI AGENTS & AUTOMATING THE IMPOSSIBLE.",
  skills: [
    emoji(
      "⚡ Build high-performance mobile apps using Flutter and native Android/iOS that are fast, smooth, and user-loved"
    ),
    emoji("🔌 Integrate powerful third-party services like Firebase, REST APIs, payments, maps, and notifications"),
    emoji(
      "☁️ Handle backend & cloud workflows with SQL/NoSQL databases, cloud services, and modern tooling"
    ),
    emoji(
      "🚀 Build intelligent AI agents and multi-agent workflows with LangChain, LangGraph and autonomous orchestration."
    ),
    emoji(
      "📚 Build context-aware RAG systems with document processing, embeddings, vector search and AI-powered applications."
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    // Row 1 — Mobile applications stack
    [
      {
        skillName: "Flutter",
        svgIcon: require("./assets/images/flutterLogo.svg").default
      },
      {
        skillName: "Android",
        fontAwesomeClassname: "fab fa-android"
      },
      {
        skillName: "iOS",
        fontAwesomeClassname: "fab fa-apple"
      },
      {
        skillName: "Google Play",
        fontAwesomeClassname: "fab fa-google-play"
      },
      {
        skillName: "App Store",
        fontAwesomeClassname: "fab fa-app-store"
      },
      {
        skillName: ".NET",
        fontAwesomeClassname: "fas fa-code"
      }
    ],
    // Row 2 — AI agents & autonomous workflows
    [
      {
        skillName: "Python",
        fontAwesomeClassname: "fab fa-python"
      },
      {
        skillName: "LangChain",
        svgIcon: require("./assets/images/langchainLogo.svg").default
      },
      {
        skillName: "LangGraph",
        svgIcon: require("./assets/images/langgraphLogo.svg").default
      },
      {
        skillName: "Vertex AI",
        svgIcon: require("./assets/images/vertexAiLogo.svg").default
      },
      {
        skillName: "Vertex RAG",
        svgIcon: require("./assets/images/ragAgentLogo.svg").default
      },
      {
        skillName: "Gemini",
        svgIcon: require("./assets/images/geminiLogo.svg").default
      }
    ]
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Karachi University",
      logo: require("./assets/images/ubitLogo.jpeg"),
      subHeader: "Bachelors of Science in Software Engineering",
      duration: "July 2016 - July 2019",
      desc: "Participated in the research of Neural Networks",
    },
    // {
    //   schoolName: "Stanford University",
    //   logo: require("./assets/images/stanfordLogo.png"),
    //   subHeader: "Bachelor of Science in Computer Science",
    //   duration: "September 2013 - April 2017",
    //   desc: "Ranked top 10% in the program. Took courses about Software Engineering, Web Security, Operating Systems, ...",
    //   descBullets: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit"]
    // }
  ]
};

// Technical proficiency cards

const techStack = {
  viewSkillBars: true, // Set it to true to show Proficiency Section
  title: "Technical Proficiency",
  subtitle: "MY ENGINEERING TOOLKIT & SPECIALIZATIONS",
  experience: [
    {
      title: "Mobile Engineering",
      level: "Expert",
      tone: "expert",
      icon: "mobile",
      skills: ["Flutter", "Dart", "Android", "iOS", "BLoC"]
    },
    {
      title: "Backend Engineering",
      level: "Advanced",
      tone: "advanced",
      icon: "backend",
      skills: ["Python", "FastAPI", "REST", "Firebase", "SQL"]
    },
    {
      title: "Agentic AI",
      level: "Advanced",
      tone: "advanced",
      icon: "ai",
      skills: ["LangChain", "LangGraph", "Deep Agents"]
    },
    {
      title: "RAG & LLMs",
      level: "Proficient",
      tone: "proficient",
      icon: "rag",
      skills: ["Embeddings", "Vector Search", "LLM APIs"]
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Sr. Software Engineer",
      company: "OCT Daily",
      companylogo: require("./assets/images/octdailyLogo.jpeg"),
      headerColor: "#c3d361",
      date: "Nov 2025 – Present",
      desc: "Building AI-powered, healthcare-centric mobile solutions that improve patient care and clinical efficiency.",
      descBullets: [
        "Developing intelligent mobile applications for healthcare using AI, computer vision, and data-driven insights",
        "Integrating Agentic AI workflows and RAG solutions to streamline medical processes through secure, scalable, simplify user interactions."
      ]
    },
    {
      role: "Sr. Software Engineer",
      company: "Techlogix",
      companylogo: require("./assets/images/techlogixLogo.jpeg"),
      headerColor: "#601a15",
      date: "Apr 2022 – Nov 2025",
      desc: "Led high-performance mobile architecture for scalable, multi-tenant products.",
      descBullets: [
        "Led the architecture and development of Eclectic, a multi-tenant HRM platform built with Flutter.",
        "Developed TMX-SD, a global sales enablement platform using Native Android, optimized for enterprise-grade reliability."
      ]
    },
    {
      role: "Software Engineer",
      company: "TPS Worldwide",
      companylogo: require("./assets/images/tpsLogo.jpeg"),
      date: "Feb 2020 – Apr 2022",
      desc: "Led the development of complex financial and enterprise applications with a focus on cross-platform efficiency.",
      descBullets: [
        "Built SOKIN, a multi-currency app supporting international transactions and digital wallets",
        "Integrated third-party SDKs to ensure 100% compatibility across Android and iOS devices."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      imageBgColor: "#e0292b",
      image: require("./assets/images/sokinLogo.svg").default,
      projectName: "SOKIN",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://sokin.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      imageBgColor: "#ffffff",
      image: require("./assets/images/eclecticLogo.svg").default,
      projectName: "Eclectic ",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://eclectic.techlogix.com/"
        }
      ]
    },
    {
      imageBgColor: "#dde899",
      image: require("./assets/images/tmxsdLogo.png"),
      projectName: "Tmx-SD",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://tlxmobility.com/"
        }
      ]
    }

  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        { name: "Certification", url: "" },
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+92-3322005271",
  email_address: "mzmkhn123@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
