import { coursesData, internshipsData, placementsData } from "./platformData";

const categoryRecords = [
  { id: "category-business-skills", name: "Business skills", slug: "business-skills", description: "Sample business and entrepreneurship learning.", order: 1 },
  { id: "category-digital-marketing", name: "Digital marketing", slug: "digital-marketing", description: "Sample digital marketing learning.", order: 2 },
  { id: "category-content-creation", name: "Content creation", slug: "content-creation", description: "Sample creator and personal-brand learning.", order: 3 },
  { id: "category-communication", name: "Communication", slug: "communication", description: "Sample communication and presentation learning.", order: 4 },
  { id: "category-finance", name: "Finance", slug: "finance", description: "Sample personal finance learning.", order: 5 },
  { id: "category-business", name: "Business", slug: "business", description: "Sample business operations learning.", order: 6 },
];

const courseCategoryById = {
  alpha: "category-business-skills",
  "digital-skills-hub": "category-digital-marketing",
  "personal-branding-hub": "category-content-creation",
  iconic: "category-communication",
  "finance-expert": "category-finance",
  "business-expert": "category-business",
};

const instructorRecords = [
  {
    id: "instructor-01",
    fullName: "Riya Kapoor",
    email: "riya.kapoor@example.test",
    expertise: "Digital marketing",
    status: "Active",
    bio: "Fictional instructor profile for the admin preview.",
  },
  {
    id: "instructor-02",
    fullName: "Arjun Mehta",
    email: "arjun.mehta@example.test",
    expertise: "Communication",
    status: "Active",
    bio: "Fictional instructor profile for the admin preview.",
  },
  {
    id: "instructor-03",
    fullName: "Nisha Rao",
    email: "nisha.rao@example.test",
    expertise: "Business skills",
    status: "Invited",
    bio: "Fictional instructor profile for the admin preview.",
  },
];

const students = [
  { id: "student-01", fullName: "Aarav Sharma", email: "aarav.sharma@example.test", courseId: "digital-skills-hub", batchId: "batch-digital-evening", joinedOn: "2026-11-18", status: "Active", progress: 64 },
  { id: "student-02", fullName: "Meera Kapoor", email: "meera.kapoor@example.test", courseId: "iconic", batchId: "batch-iconic-weekend", joinedOn: "2026-11-16", status: "Active", progress: 82 },
  { id: "student-03", fullName: "Rohan Mehta", email: "rohan.mehta@example.test", courseId: "alpha", batchId: "batch-alpha-weekend", joinedOn: "2026-11-12", status: "Review", progress: 38 },
  { id: "student-04", fullName: "Isha Verma", email: "isha.verma@example.test", courseId: "personal-branding-hub", batchId: "batch-branding-evening", joinedOn: "2026-11-10", status: "Active", progress: 91 },
  { id: "student-05", fullName: "Kabir Rao", email: "kabir.rao@example.test", courseId: "finance-expert", batchId: "batch-finance-evening", joinedOn: "2026-11-06", status: "Inactive", progress: 17 },
  { id: "student-06", fullName: "Anaya Das", email: "anaya.das@example.test", courseId: "business-expert", batchId: "batch-business-weekend", joinedOn: "2026-11-02", status: "Active", progress: 56 },
];

const digitalSkillsLessons = [
  [
    {
      title: "Orientation: your Skill Up learning room",
      type: "Reading",
      duration: "4 min",
      description: "A short guide to the sample course structure and learning controls.",
      notes: "This fictional orientation explains the course outline, lesson navigation, and local preview controls.",
    },
    {
      title: "Discover the digital marketing landscape",
      type: "Reading",
      duration: "7 min",
      description: "Explore the channels and goals that shape a practical digital marketing plan.",
      notes: "Digital marketing connects audience research, useful content, channel selection, and measurable outcomes.",
    },
    {
      title: "Map a simple customer funnel",
      type: "Reading",
      duration: "8 min",
      description: "Trace a sample journey from first discovery through a useful next step.",
    },
  ],
  [
    {
      title: "Build a clear creator profile",
      type: "Reading",
      duration: "6 min",
      description: "Use a focused profile promise and consistent visual language.",
      notes: "Sample checklist: define one audience, state one clear benefit, choose a consistent tone, and provide one relevant next step.",
    },
    {
      title: "Plan a short-form content calendar",
      type: "Reading",
      duration: "9 min",
      description: "Turn a campaign theme into a small, repeatable set of content ideas.",
    },
    {
      title: "Review engagement signals",
      type: "Reading",
      duration: "6 min",
      description: "Compare sample reach, saves, and replies without treating a single metric as a result.",
      notes: "Engagement metrics are examples only. Review them alongside audience fit, content purpose, and measurement limits.",
    },
  ],
  [
    {
      title: "Organize a campaign tracking sheet",
      type: "Reading",
      duration: "8 min",
      description: "Set up sample fields for dates, channels, content, and outcomes.",
      notes: "A useful tracking sheet can include campaign, channel, publish date, reach, clicks, and a short observation.",
    },
    {
      title: "Campaign reporting walkthrough",
      type: "Video",
      duration: "Sample clip",
      description: "A bundled Skill Up overview video is included to exercise the player. It is not a recording of this analytics lesson.",
      videoUrl: "/skillup-video.mp4",
      resourceTitle: "Sample reporting notes",
      notes: "This sample lesson does not include real campaign data. Use the tracking fields above to practice describing a trend and a next experiment.",
    },
  ],
  [
    {
      title: "Read a sample campaign report",
      type: "Reading",
      duration: "7 min",
      description: "Summarize what the sample numbers can and cannot tell you.",
    },
    {
      title: "Choose one optimization experiment",
      type: "Reading",
      duration: "5 min",
      description: "Write a small, testable next step from a fictional campaign observation.",
      notes: "State the observation, one proposed change, what you would measure, and what the sample data cannot prove.",
    },
    {
      title: "Course reflection and next steps",
      type: "Reading",
      duration: "4 min",
      description: "Capture one skill to practice and one question for a future mentor session.",
    },
  ],
];

const digitalSkillsCompletedLessonIds = [
  "digital-skills-hub-module-1-lecture-1",
  "digital-skills-hub-module-1-lecture-2",
  "digital-skills-hub-module-1-lecture-3",
  "digital-skills-hub-module-2-lecture-1",
  "digital-skills-hub-module-2-lecture-2",
  "digital-skills-hub-module-2-lecture-3",
  "digital-skills-hub-module-3-lecture-1",
];

function makeModules(course) {
  return course.modules.map((title, index) => {
    const moduleId = `${course.id}-module-${index + 1}`;
    const sampleLessons = course.id === "digital-skills-hub"
      ? digitalSkillsLessons[index] ?? []
      : [];
    return {
      id: moduleId,
      title,
      description: "",
      order: index + 1,
      lectures: sampleLessons.map((lesson, lessonIndex) => ({
        ...lesson,
        id: `${moduleId}-lecture-${lessonIndex + 1}`,
        order: lessonIndex + 1,
        isPreview: true,
      })),
    };
  });
}

function makePlacementRecord(item, kind, index) {
  return {
    id: item.id,
    title: item.jobTitle,
    type: kind,
    company: item.company,
    location: item.location,
    description: item.about,
    status: index === 0 ? "Open" : "Draft",
  };
}

export function createDefaultAdminCmsData() {
  const courses = coursesData.map((course, index) => ({
    ...course,
    categoryId: courseCategoryById[course.id],
    instructorId: instructorRecords[index % instructorRecords.length].id,
    slug: course.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    level: index % 2 === 0 ? "Beginner" : "Intermediate",
    language: "English",
    status: index < 4 ? "Published" : "Draft",
    featured: index < 2,
    modules: makeModules(course),
  }));

  return {
    version: 2,
    courses,
    categories: categoryRecords,
    instructors: instructorRecords,
    students,
    batches: [
      { id: "batch-digital-evening", name: "Digital Skills · Evening · Demo", courseId: "digital-skills-hub", instructorId: "instructor-01", startDate: "2026-12-10", endDate: "2027-02-04", startTime: "18:30", endTime: "20:00", days: "Tuesday, Thursday", capacity: 30, status: "Scheduled" },
      { id: "batch-iconic-weekend", name: "Iconic · Weekend · Demo", courseId: "iconic", instructorId: "instructor-02", startDate: "2026-12-12", endDate: "2027-02-20", startTime: "10:00", endTime: "11:30", days: "Saturday", capacity: 24, status: "Scheduled" },
      { id: "batch-alpha-weekend", name: "Alpha · Weekend · Demo", courseId: "alpha", instructorId: "instructor-03", startDate: "2026-12-13", endDate: "2027-01-24", startTime: "11:00", endTime: "12:30", days: "Sunday", capacity: 20, status: "Scheduled" },
      { id: "batch-branding-evening", name: "Personal Branding · Evening · Demo", courseId: "personal-branding-hub", instructorId: "instructor-01", startDate: "2026-12-15", endDate: "2027-02-09", startTime: "19:00", endTime: "20:30", days: "Monday, Wednesday", capacity: 26, status: "Scheduled" },
      { id: "batch-finance-evening", name: "Finance Expert · Evening · Demo", courseId: "finance-expert", instructorId: "instructor-03", startDate: "2026-12-17", endDate: "2027-03-11", startTime: "18:00", endTime: "19:30", days: "Tuesday, Thursday", capacity: 22, status: "Scheduled" },
      { id: "batch-business-weekend", name: "Business Expert · Weekend · Demo", courseId: "business-expert", instructorId: "instructor-02", startDate: "2026-12-19", endDate: "2027-03-20", startTime: "09:30", endTime: "11:00", days: "Saturday", capacity: 18, status: "Scheduled" },
    ],
    enrollments: students.map((student, index) => ({
      id: `enrollment-${String(index + 1).padStart(2, "0")}`,
      studentId: student.id,
      courseId: student.courseId,
      batchId: student.batchId,
      enrolledOn: student.joinedOn,
      status: index === 4 ? "Paused" : "Active",
      paymentStatus: "Demo only",
      ...(student.id === "student-01"
        ? { completedLectureIds: digitalSkillsCompletedLessonIds }
        : {}),
    })),
    testimonials: [
      { id: "testimonial-01", author: "Sample Learner A", role: "Digital Skills Hub · demo", quote: "A fictional sample testimonial used to preview this content editor.", rating: 5, status: "Draft" },
      { id: "testimonial-02", author: "Sample Learner B", role: "Alpha · demo", quote: "This placeholder is not a real learner statement or endorsement.", rating: 4, status: "Draft" },
    ],
    faqs: [
      { id: "faq-01", question: "Can I preview course information here?", answer: "Yes. This admin panel is a frontend-only preview and does not publish changes to the public site.", category: "General", order: 1, status: "Draft" },
      { id: "faq-02", question: "Are the course records live?", answer: "No. Course and learner records are fictional demo data stored only in this browser.", category: "Courses", order: 2, status: "Draft" },
      { id: "faq-03", question: "Does this panel accept payments?", answer: "No payment provider or checkout action is connected.", category: "Payments", order: 3, status: "Draft" },
    ],
    certificates: [
      { id: "certificate-01", studentId: "student-02", courseId: "iconic", certificateCode: "DEMO-SU-001", issuedOn: "2026-11-20", status: "Sample" },
      { id: "certificate-02", studentId: "student-04", courseId: "personal-branding-hub", certificateCode: "DEMO-SU-002", issuedOn: "2026-11-22", status: "Sample" },
    ],
    placements: [
      ...internshipsData.map((item, index) => makePlacementRecord(item, "Internship", index)),
      ...placementsData.map((item, index) => makePlacementRecord(item, "Placement", index + internshipsData.length)),
    ],
    applications: [
      { id: "application-01", studentId: "student-02", opportunityId: "frontend-react-intern", appliedOn: "2026-11-25", status: "Interview", notes: "Fictional candidate application for preview." },
      { id: "application-02", studentId: "student-03", opportunityId: "business-dev-assoc", appliedOn: "2026-11-24", status: "Screening", notes: "Fictional candidate application for preview." },
      { id: "application-03", studentId: "student-04", opportunityId: "jr-fullstack-dev", appliedOn: "2026-11-22", status: "Shortlisted", notes: "Fictional candidate application for preview." },
      { id: "application-04", studentId: "student-05", opportunityId: "digital-marketing-intern", appliedOn: "2026-11-20", status: "New", notes: "Fictional candidate application for preview." },
      { id: "application-05", studentId: "student-06", opportunityId: "jr-fullstack-dev", appliedOn: "2026-11-19", status: "Interview", notes: "Fictional candidate application for preview." },
    ],
    coupons: [
      { id: "coupon-01", code: "WELCOME10", description: "Illustrative 10% preview offer", discountType: "Percent", discountValue: 10, expiresOn: "2027-03-31", status: "Active" },
      { id: "coupon-02", code: "SKILLUP25", description: "Illustrative 25% preview offer", discountType: "Percent", discountValue: 25, expiresOn: "2027-03-31", status: "Paused" },
      { id: "coupon-03", code: "CAREER500", description: "Illustrative fixed-value preview offer", discountType: "Fixed amount", discountValue: 500, expiresOn: "2027-03-31", status: "Draft" },
    ],
    websiteContent: [
      { id: "content-01", section: "Home hero", title: "Hero heading · draft", body: "A sample editable headline for a future content-management integration.", status: "Draft" },
      { id: "content-02", section: "About", title: "About intro · draft", body: "This CMS preview does not publish or change public website content.", status: "Draft" },
      { id: "content-03", section: "Courses", title: "Course section intro · draft", body: "Sample copy for previewing content fields and character limits.", status: "Draft" },
    ],
    banners: [
      { id: "banner-01", title: "Home welcome banner · demo", placement: "Home page", imageUrl: "", startsOn: "2026-12-01", endsOn: "2027-01-31", status: "Draft" },
      { id: "banner-02", title: "Course catalogue banner · demo", placement: "Course catalogue", imageUrl: "", startsOn: "2026-12-01", endsOn: "2027-01-31", status: "Draft" },
    ],
    announcements: [
      { id: "announcement-01", title: "Demo announcement", message: "This sample notice is visible only in the CMS preview.", audience: "All learners", publishOn: "2026-12-01", status: "Draft" },
    ],
    activity: [
      { id: "activity-01", title: "Sample course record reviewed", detail: "Digital Skills Hub · Earlier today" },
      { id: "activity-02", title: "Sample batch schedule prepared", detail: "Digital Skills · Evening · Demo" },
      { id: "activity-03", title: "Demo content draft added", detail: "Home hero · Not published" },
    ],
    settings: {
      siteLabel: "Skill Up · Preview",
      supportContact: "demo@example.test",
      displayCurrency: "INR",
      timezone: "Asia/Kolkata",
    },
  };
}

export const ADMIN_CMS_STORAGE_KEY = "skillup_admin_cms_preview_v1";

const requiredArrayKeys = [
  "courses",
  "categories",
  "instructors",
  "students",
  "batches",
  "enrollments",
  "testimonials",
  "faqs",
  "certificates",
  "placements",
  "applications",
  "coupons",
  "websiteContent",
  "banners",
  "announcements",
  "activity",
];

export function isValidAdminCmsData(value) {
  return Boolean(
    value &&
      value.version === 2 &&
      requiredArrayKeys.every((key) => Array.isArray(value[key])) &&
      value.settings &&
      typeof value.settings === "object" &&
      !Array.isArray(value.settings)
  );
}

export function migrateAdminCmsData(value) {
  if (
    value &&
    value.version === 1 &&
    (!Object.prototype.hasOwnProperty.call(value, "applications") ||
      Array.isArray(value.applications)) &&
    requiredArrayKeys
      .filter((key) => key !== "applications")
      .every((key) => Array.isArray(value[key])) &&
    value.settings &&
    typeof value.settings === "object" &&
    !Array.isArray(value.settings)
  ) {
    const defaults = createDefaultAdminCmsData();
    const defaultCourse = defaults.courses.find(
      (course) => course.id === "digital-skills-hub"
    );
    const defaultEnrollment = defaults.enrollments.find(
      (enrollment) => enrollment.studentId === "student-01"
    );
    const courses = value.courses.map((course) => {
      if (course.id !== "digital-skills-hub" || !Array.isArray(course.modules)) {
        return course;
      }
      return {
        ...course,
        modules: course.modules.map((module) => {
          const defaultModule = defaultCourse.modules.find(
            (item) => item.id === module.id
          );
          if (
            !defaultModule ||
            !Array.isArray(module.lectures) ||
            module.lectures.length > 0 ||
            defaultModule.lectures.length === 0
          ) {
            return module;
          }
          return { ...module, lectures: defaultModule.lectures };
        }),
      };
    });
    const enrollments = value.enrollments.map((enrollment) => {
      if (
        enrollment.studentId !== "student-01" ||
        enrollment.courseId !== "digital-skills-hub" ||
        Object.prototype.hasOwnProperty.call(enrollment, "completedLectureIds")
      ) {
        return enrollment;
      }
      return {
        ...enrollment,
        completedLectureIds: defaultEnrollment.completedLectureIds,
      };
    });
    return {
      ...value,
      version: 2,
      courses,
      enrollments,
      applications: Array.isArray(value.applications)
        ? value.applications
        : defaults.applications,
    };
  }
  return value;
}
