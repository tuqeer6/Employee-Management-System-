const employees = [
  {
    id: 1,
    firstName: "Ali",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 5,
      new: 4,
      completed: 7,
      failed: 4,
    },
    tasks: [
      {
        title: "Design Login Page",
        description: "Create UI for login page using Tailwind CSS",
        date: "2026-02-01",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar on mobile",
        date: "2026-01-28",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Prepare UI Report",
        description: "Document UI components used in the project",
        date: "2026-01-25",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 2,
    firstName: "Ayesha",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 5,
      new: 2,
      completed: 4,
      failed: 1,
    },
    tasks: [
      {
        title: "API Integration",
        description: "Integrate login API with frontend",
        date: "2026-02-02",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Token Handling",
        description: "Implement JWT token storage",
        date: "2026-01-30",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Debug Auth Issue",
        description: "Fix authentication failure on refresh",
        date: "2026-01-27",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 3,
    firstName: "Hassan",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 7,
      new: 1,
      completed: 2,
      failed: 0,
    },
    tasks: [
      {
        title: "Database Schema",
        description: "Design schema for task management",
        date: "2026-02-01",
        category: "Database",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Seed Data",
        description: "Insert dummy employee data",
        date: "2026-01-29",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Optimize Queries",
        description: "Improve performance of task queries",
        date: "2026-01-26",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 4,
    firstName: "Sara",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 6,
      new: 9,
      completed: 1,
      failed: 3,
    },
    tasks: [
      {
        title: "Create Dashboard",
        description: "Build employee dashboard UI",
        date: "2026-02-03",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Chart Integration",
        description: "Add task progress charts",
        date: "2026-01-31",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "UI Testing",
        description: "Test dashboard responsiveness",
        date: "2026-01-27",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 5,
    firstName: "Bilal",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 10,
      new: 12,
      completed: 21,
      failed: 5,
    },
    tasks: [
      {
        title: "Write Unit Tests",
        description: "Add unit tests for task reducer",
        date: "2026-02-02",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Refactor Code",
        description: "Improve code readability",
        date: "2026-01-30",
        category: "Refactoring",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Fix Test Errors",
        description: "Resolve failing unit tests",
        date: "2026-01-26",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
];


const admin = [
  {
    id: 1,
    firstName: "Imran",
    email:"a@a.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorge = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};
