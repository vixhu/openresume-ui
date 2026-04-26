// Dummy data for testing the UI
export const MOCK_PROFILE = {
  resume: {
    user: {
      email: "john.doe@example.com",
      firstName: "John",
      lastName: "Doe",
    },
    experiences: [
      {
        jobRole: "Senior Product Manager",
        company: "Tech Corp",
        location: "San Francisco, CA",
        fromDate: "2021-01-15",
        toDate: null,
        description:
          "Led cross-functional teams to deliver product features. Increased user engagement by 45% through data-driven improvements.",
      },
      {
        jobRole: "Product Manager",
        company: "StartUp Inc",
        location: "San Francisco, CA",
        fromDate: "2019-06-01",
        toDate: "2020-12-31",
        description:
          "Managed product roadmap and coordinated with engineering and design. Launched 3 major features that resulted in 30% revenue growth.",
      },
      {
        jobRole: "Associate Product Manager",
        company: "Digital Solutions",
        location: "New York, NY",
        fromDate: "2018-02-01",
        toDate: "2019-05-31",
        description:
          "Conducted market research and user interviews. Created wireframes and specifications for mobile app features.",
      },
    ],
    educations: [
      {
        stream: "Master of Business Administration (MBA)",
        university: "Stanford University",
        degreeLevel: "Master",
        fromDate: "2016-09-01",
        toDate: "2018-05-31",
      },
      {
        stream: "Bachelor of Science in Computer Science",
        university: "UC Berkeley",
        degreeLevel: "Bachelor",
        fromDate: "2012-09-01",
        toDate: "2016-05-31",
      },
    ],
    skills: [
      { skillName: "Product Strategy" },
      { skillName: "User Research" },
      { skillName: "Data Analysis" },
      { skillName: "Agile Methodology" },
      { skillName: "Figma" },
      { skillName: "SQL" },
      { skillName: "A/B Testing" },
      { skillName: "Roadmap Planning" },
    ],
    profiles: {
      linkedin_url: "https://linkedin.com/in/johndoe",
    },
  },
};

export const MOCK_ANALYTICS = {
  weeklyViews: 142,
  uniqueVisitors: 89,
  avgTime: "2m 14s",
  downloads: 11,
};

export const MOCK_VERSIONS = [
  { label: "Design lead — v4", date: "Today" },
  { label: "PM track — v3", date: "Mar 28" },
  { label: "Startup focus — v2", date: "Mar 12" },
];

export const MOCK_ATS = {
  score: 86,
  label: "Good — a few improvements possible",
  tips: ["Add measurable impact to role #2", "Include a brief summary section"],
};

export const MOCK_USER = {
  id: "user_123",
  email: "john.doe@example.com",
  firstName: "John",
  lastName: "Doe",
  verified: true,
};
