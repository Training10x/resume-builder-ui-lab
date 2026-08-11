const resume = {
  firstName: "James",
  lastName: "Carter",
  jobTitle: "Full Stack Developer",
  address: "Charlotte, North Carolina",
  phone: "+1 704 555 0148",
  email: "james.carter@example.com",
  themeColor: "#B45309",
  summary:
    "Full stack developer focused on accessible interfaces, dependable APIs and practical product improvements.",
  experience: [
    {
      id: 1,
      title: "Full Stack Developer",
      companyName: "Northstar Commerce",
      city: "Charlotte",
      state: "NC",
      startDate: "Jan 2023",
      endDate: "",
      currentlyWorking: true,
      summary:
        "Builds responsive React features and maintains Node.js services used by internal operations teams.",
    },
    {
      id: 2,
      title: "Frontend Developer",
      companyName: "Cedar Labs",
      city: "Raleigh",
      state: "NC",
      startDate: "May 2021",
      endDate: "Dec 2022",
      currentlyWorking: false,
      summary:
        "Created reusable interface components and improved keyboard access across customer workflows.",
    },
  ],
  education: [
    {
      id: 1,
      universityName: "Western Carolina University",
      startDate: "Aug 2017",
      endDate: "May 2021",
      degree: "Bachelor of Science",
      major: "Computer Science",
      description: "Coursework included web development, databases and software testing.",
    },
  ],
  skills: [
    { id: 1, name: "React", rating: 90 },
    { id: 2, name: "JavaScript", rating: 88 },
    { id: 3, name: "Node.js", rating: 82 },
    { id: 4, name: "SQL", rating: 78 },
  ],
}

export default resume
