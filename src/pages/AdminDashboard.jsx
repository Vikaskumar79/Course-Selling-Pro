import { useState } from "react";
import { createDefaultAdminCmsData } from "../data/adminCmsData";
import AdminCmsLayout from "../components/admin/AdminCmsLayout";
import AdminCollectionManager from "../components/admin/AdminCollectionManager";
import AdminOverview from "../components/admin/AdminOverview";
import BatchesAndSchedule from "../components/admin/BatchesAndSchedule";
import CourseBuilder from "../components/admin/CourseBuilder";
import MediaLibrary from "../components/admin/MediaLibrary";
import AdminSettings from "../components/admin/AdminSettings";
import PlacementsManagement from "../components/admin/PlacementsManagement";
import {
  clearAdminCmsData,
  readAdminCmsData,
  writeAdminCmsData,
} from "../utils/adminCmsStorage";

const collectionLabels = {
  courses: "course",
  categories: "category",
  instructors: "instructor",
  students: "student",
  batches: "batch",
  enrollments: "enrollment",
  testimonials: "testimonial",
  faqs: "FAQ",
  certificates: "certificate",
  placements: "placement",
  applications: "application",
  coupons: "coupon",
  websiteContent: "content entry",
  banners: "banner",
  announcements: "announcement",
};

const uniqueFields = {
  courses: ["slug", "sku"],
  categories: ["slug", "name"],
  instructors: ["email"],
  students: ["email"],
  batches: ["name"],
  coupons: ["code"],
};

const createDemoId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const makeOptions = (items, valueKey, labelKey) =>
  items.map((item) => ({ value: item[valueKey], label: item[labelKey] }));

const formatPreviewCurrency = (value, currency) => {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(value));
  } catch {
    return `${value} ${currency}`;
  }
};

function AdminDashboard() {
  const [initialState] = useState(readAdminCmsData);
  const [data, setData] = useState(initialState.data);
  const [storageBlocked, setStorageBlocked] = useState(initialState.storageBlocked);
  const [storageError, setStorageError] = useState(initialState.storageError);
  const [activeSection, setActiveSection] = useState("overview");

  const commitData = (nextData) => {
    if (storageBlocked) return;
    setData(nextData);
    try {
      writeAdminCmsData(nextData);
      setStorageError("");
    } catch (error) {
      setStorageError(error.message);
    }
  };

  const addActivity = (currentData, title, detail) => ({
    ...currentData,
    activity: [
      {
        id: createDemoId("activity"),
        title,
        detail: `${detail} · Local preview only`,
      },
      ...currentData.activity,
    ].slice(0, 40),
  });

  const saveCollectionRecord = (collection, submittedRecord) => {
    if (storageBlocked) return "Editing is paused until saved preview data is reset.";
    const records = data[collection] ?? [];
    const existing = records.find((item) => item.id === submittedRecord.id);
    const record = { ...submittedRecord };

    for (const field of uniqueFields[collection] ?? []) {
      const currentValue = String(record[field] ?? "").trim().toLowerCase();
      if (!currentValue) continue;
      const duplicate = records.find(
        (item) => item.id !== record.id && String(item[field] ?? "").trim().toLowerCase() === currentValue
      );
      if (duplicate) return `${field === "slug" ? "Slug" : field} must be unique within this demo list.`;
    }

    if (collection === "courses") {
      if (record.categoryId && !data.categories.some((item) => item.id === record.categoryId)) return "Select an existing demo category.";
      if (record.instructorId && !data.instructors.some((item) => item.id === record.instructorId)) return "Select an existing demo instructor.";
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) return "Use lowercase letters, numbers, and single hyphens in the course slug.";
      record.modules = existing ? existing.modules : record.modules ?? [];
    }

    if (collection === "batches") {
      const course = data.courses.find((item) => item.id === record.courseId);
      const instructor = data.instructors.find((item) => item.id === record.instructorId);
      if (!course) return "Select an existing demo course for this batch.";
      if (!instructor) return "Select an existing demo instructor for this batch.";
      if (record.endDate < record.startDate) return "The end date must be on or after the start date.";
      if (record.endTime <= record.startTime) return "The end time must be after the start time.";
      if (existing && existing.courseId !== record.courseId) {
        const dependentEnrollment = data.enrollments.some((item) => item.batchId === record.id && item.courseId !== record.courseId);
        const dependentStudent = data.students.some((item) => item.batchId === record.id && item.courseId !== record.courseId);
        if (dependentEnrollment || dependentStudent) return "This batch has linked demo learners or enrollments. Remove or update those links before changing its course.";
      }
    }

    if (collection === "students") {
      const course = data.courses.find((item) => item.id === record.courseId);
      const batch = data.batches.find((item) => item.id === record.batchId);
      if (!course) return "Select an existing demo course.";
      if (!batch) return "Select an existing demo batch.";
      if (batch.courseId !== course.id) return "The selected batch is linked to a different course.";
    }

    if (collection === "enrollments") {
      const student = data.students.find((item) => item.id === record.studentId);
      const course = data.courses.find((item) => item.id === record.courseId);
      const batch = data.batches.find((item) => item.id === record.batchId);
      if (!student || !course || !batch) return "Select an existing demo student, course, and batch.";
      if (student.courseId !== course.id || batch.courseId !== course.id) return "The student, course, and batch references must match.";
    }

    if (collection === "certificates") {
      const student = data.students.find((item) => item.id === record.studentId);
      if (!student) return "Select an existing demo student.";
      if (!data.courses.some((item) => item.id === record.courseId)) return "Select an existing demo course.";
      if (student.courseId !== record.courseId) return "The selected student is enrolled in a different sample course.";
    }

    if (collection === "applications") {
      if (!data.students.some((item) => item.id === record.studentId)) return "Select an existing demo candidate.";
      if (!data.placements.some((item) => item.id === record.opportunityId)) return "Select an existing demo opportunity.";
    }

    if (collection === "coupons" && record.discountType === "Percent" && record.discountValue > 100) {
      return "An illustrative percentage value must be between 0 and 100.";
    }

    if (collection === "banners" && record.startsOn && record.endsOn && record.endsOn < record.startsOn) {
      return "The banner end date must be on or after its start date.";
    }

    const updatedRecord = {
      ...record,
      ...(collection === "categories" && !record.order ? { order: records.length + 1 } : {}),
    };
    const nextRecords = existing
      ? records.map((item) => item.id === record.id ? updatedRecord : item)
      : [...records, updatedRecord];
    commitData(addActivity(
      { ...data, [collection]: nextRecords },
      `${existing ? "Updated" : "Created"} ${collectionLabels[collection]} preview`,
      updatedRecord.title ?? updatedRecord.name ?? updatedRecord.fullName ?? updatedRecord.code ?? updatedRecord.id
    ));
    return "";
  };

  const deleteCollectionRecord = (collection, record) => {
    if (storageBlocked) return "Editing is paused until saved preview data is reset.";
    const linkedRecordMessages = {
      courses: [
        [data.batches.some((item) => item.courseId === record.id), "This course is linked to a demo batch. Remove that batch first."],
        [data.students.some((item) => item.courseId === record.id), "This course is assigned to demo students. Update or remove those profiles first."],
        [data.enrollments.some((item) => item.courseId === record.id), "This course has demo enrollments. Remove those enrollments first."],
        [data.certificates.some((item) => item.courseId === record.id), "This course is referenced by a demo certificate. Remove that sample certificate first."],
      ],
      categories: [[data.courses.some((item) => item.categoryId === record.id), "This category is used by a demo course. Reassign that course first."]],
      instructors: [
        [data.courses.some((item) => item.instructorId === record.id), "This instructor is assigned to a demo course. Reassign that course first."],
        [data.batches.some((item) => item.instructorId === record.id), "This instructor is assigned to a demo batch. Reassign that batch first."],
      ],
      students: [
        [data.enrollments.some((item) => item.studentId === record.id), "This student has a demo enrollment. Remove it first."],
        [data.certificates.some((item) => item.studentId === record.id), "This student is referenced by a demo certificate. Remove that sample certificate first."],
        [data.applications.some((item) => item.studentId === record.id), "This student is referenced by a demo application. Remove that sample application first."],
      ],
      batches: [
        [data.students.some((item) => item.batchId === record.id), "This batch is assigned to demo students. Reassign those profiles first."],
        [data.enrollments.some((item) => item.batchId === record.id), "This batch has demo enrollments. Remove them first."],
      ],
      placements: [[data.applications.some((item) => item.opportunityId === record.id), "This opportunity is referenced by a demo application. Remove that sample application first."]],
    };
    const blockedReason = (linkedRecordMessages[collection] ?? []).find(([isLinked]) => isLinked)?.[1];
    if (blockedReason) return blockedReason;

    commitData(addActivity(
      { ...data, [collection]: data[collection].filter((item) => item.id !== record.id) },
      `Removed ${collectionLabels[collection]} preview`,
      record.title ?? record.name ?? record.fullName ?? record.code ?? record.id
    ));
    return "";
  };

  const duplicateRecord = (collection, record) => {
    const copy = { ...record, id: createDemoId(collection) };
    if (collection === "courses") {
      copy.title = `${record.title} copy`;
      const suffix = Date.now().toString(36);
      copy.slug = `${record.slug}-copy-${suffix}`;
      copy.sku = `${record.sku}-COPY-${suffix.toUpperCase()}`;
      copy.status = "Draft";
      copy.modules = record.modules.map((module, index) => ({
        ...module,
        id: createDemoId("module"),
        order: index + 1,
        lectures: module.lectures.map((lecture, lectureIndex) => ({
          ...lecture,
          id: createDemoId("lecture"),
          order: lectureIndex + 1,
        })),
      }));
    } else {
      const nameKey = collection === "students" || collection === "instructors" ? "fullName" : collection === "coupons" ? "code" : "title";
      if (copy[nameKey]) copy[nameKey] = `${copy[nameKey]} copy`;
      if (collection === "categories") copy.slug = `${record.slug}-copy`;
      if (copy.status) copy.status = "Draft";
    }
    return saveCollectionRecord(collection, copy);
  };

  const updateCourseModules = (courseId, patch) => {
    if (storageBlocked) return;
    commitData(addActivity({
      ...data,
      courses: data.courses.map((course) => course.id === courseId ? { ...course, ...patch } : course),
    }, "Updated curriculum preview", data.courses.find((item) => item.id === courseId)?.title ?? courseId));
  };

  const moveCategory = (record, direction) => {
    if (storageBlocked) return;
    const index = data.categories.findIndex((item) => item.id === record.id);
    const destination = index + direction;
    if (index < 0 || destination < 0 || destination >= data.categories.length) return;
    const categories = [...data.categories];
    [categories[index], categories[destination]] = [categories[destination], categories[index]];
    const ordered = categories.map((item, categoryIndex) => ({ ...item, order: categoryIndex + 1 }));
    commitData(addActivity({ ...data, categories: ordered }, "Reordered category previews", record.name));
  };

  const saveSettings = (settings) => {
    if (storageBlocked) return;
    commitData(addActivity({ ...data, settings }, "Updated preview settings", settings.siteLabel));
  };

  const resetDemoData = () => {
    try {
      clearAdminCmsData();
      setStorageBlocked(false);
      setStorageError("");
      const defaults = createDefaultAdminCmsData();
      setData(defaults);
      try {
        writeAdminCmsData(defaults);
      } catch (error) {
        setStorageError(error.message);
      }
      return { ok: true, settings: defaults.settings };
    } catch (error) {
      setStorageError(error.message);
      return false;
    }
  };

  const options = {
    courses: makeOptions(data.courses, "id", "title"),
    categories: makeOptions(data.categories, "id", "name"),
    instructors: makeOptions(data.instructors, "id", "fullName"),
    students: makeOptions(data.students, "id", "fullName"),
    batches: makeOptions(data.batches, "id", "name"),
  };
  const findLabel = (items, id, labelKey) => items.find((item) => item.id === id)?.[labelKey] ?? "Not linked";

  const collectionConfigs = {
    courses: {
      title: "Course management",
      description: "Manage fictional course catalogue records. Existing source course IDs and descriptions are retained in this separate CMS preview model.",
      fields: [
        { key: "title", label: "Course title", group: "Course basics", required: true, maxLength: 100 },
        { key: "sku", label: "SKU", group: "Course basics", required: true, maxLength: 40 },
        { key: "slug", label: "URL slug", group: "Course basics", required: true, maxLength: 120 },
        { key: "categoryId", label: "Category", group: "Course basics", type: "select", options: options.categories },
        { key: "instructorId", label: "Instructor", group: "Course basics", type: "select", options: options.instructors },
        { key: "shortDesc", label: "Short description", group: "Course details", type: "textarea", required: true, maxLength: 220 },
        { key: "about", label: "Course overview", group: "Course details", type: "textarea", rows: 4, maxLength: 1200 },
        { key: "duration", label: "Duration label", group: "Course details", maxLength: 50 },
        { key: "level", label: "Level", group: "Course details", type: "select", options: ["Beginner", "Intermediate", "Advanced", "All levels"].map((item) => ({ value: item, label: item })) },
        { key: "language", label: "Language", group: "Course details", maxLength: 40 },
        { key: "price", label: "Display price", group: "Preview metadata", type: "number", min: 0 },
        { key: "oldPrice", label: "Previous display price", group: "Preview metadata", type: "number", min: 0 },
        { key: "tag", label: "Tag", group: "Preview metadata", maxLength: 40 },
        { key: "status", label: "Preview status", group: "Preview metadata", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "In review", "Published", "Archived"].map((item) => ({ value: item, label: item })) },
        { key: "featured", label: "Featured in demo preview", group: "Preview metadata", type: "checkbox" },
      ],
      columns: [
        { key: "title", label: "Course" },
        { key: "categoryId", label: "Category", render: (record) => findLabel(data.categories, record.categoryId, "name") },
        { key: "modules", label: "Modules", render: (record) => `${record.modules.length} · ${record.modules.reduce((total, module) => total + module.lectures.length, 0)} lessons` },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "course",
      allowDuplicate: true,
    },
    categories: {
      title: "Course categories",
      description: "Organize sample courses with editable category labels and order. Category deletion is blocked while any demo course references it.",
      fields: [
        { key: "name", label: "Category name", required: true, maxLength: 80 },
        { key: "slug", label: "Slug", required: true, maxLength: 100 },
        { key: "description", label: "Description", type: "textarea", maxLength: 500 },
        { key: "order", label: "Display order", type: "number", min: 1 },
      ],
      columns: [
        { key: "order", label: "Order" },
        { key: "name", label: "Category" },
        { key: "slug", label: "Slug" },
        { key: "description", label: "Description" },
      ],
      entityLabel: "category",
      onMove: moveCategory,
      defaultSortKey: "order",
    },
    instructors: {
      title: "Instructor management",
      description: "Browse fictional instructor profiles and maintain course/batch assignments inside this browser-only model.",
      fields: [
        { key: "fullName", label: "Display name", required: true, maxLength: 100 },
        { key: "email", label: "Sample email", type: "email", required: true, helpText: "Use a fictional .test address. No email is sent." },
        { key: "expertise", label: "Expertise", required: true, maxLength: 100 },
        { key: "bio", label: "Biography", type: "textarea", maxLength: 800 },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Active", options: ["Active", "Invited", "Inactive"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "fullName", label: "Instructor" },
        { key: "expertise", label: "Expertise" },
        { key: "email", label: "Sample email" },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "instructor",
      showProfile: true,
    },
    students: {
      title: "Student management",
      description: "Review fictional learner profiles, sample progress, and course/batch links. No real student identity or account is represented.",
      fields: [
        { key: "fullName", label: "Display name", required: true, maxLength: 100 },
        { key: "email", label: "Sample email", type: "email", required: true, helpText: "Fictional .test address only." },
        { key: "courseId", label: "Course", type: "select", required: true, options: options.courses },
        { key: "batchId", label: "Batch", type: "select", required: true, options: options.batches },
        { key: "joinedOn", label: "Joined date · sample", type: "date", required: true },
        { key: "progress", label: "Progress · illustrative %", type: "number", min: 0, max: 100, required: true },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Active", options: ["Active", "Review", "Inactive"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "fullName", label: "Student" },
        { key: "courseId", label: "Course", render: (record) => findLabel(data.courses, record.courseId, "title") },
        { key: "batchId", label: "Batch", render: (record) => findLabel(data.batches, record.batchId, "name") },
        { key: "progress", label: "Progress", render: (record) => `${record.progress}% · demo` },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "student",
      showProfile: true,
    },
    enrollments: {
      title: "Enrollment management",
      description: "Maintain linked sample enrollment rows. Payment state is intentionally not connected to checkout or financial records.",
      fields: [
        { key: "studentId", label: "Student", type: "select", required: true, options: options.students },
        { key: "courseId", label: "Course", type: "select", required: true, options: options.courses },
        { key: "batchId", label: "Batch", type: "select", required: true, options: options.batches },
        { key: "enrolledOn", label: "Enrollment date · sample", type: "date", required: true },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Active", options: ["Active", "Paused", "Completed", "Cancelled"].map((item) => ({ value: item, label: item })) },
        { key: "paymentStatus", label: "Payment preview", type: "select", options: ["Demo only", "Not connected", "Not recorded"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "studentId", label: "Student", render: (record) => findLabel(data.students, record.studentId, "fullName") },
        { key: "courseId", label: "Course", render: (record) => findLabel(data.courses, record.courseId, "title") },
        { key: "batchId", label: "Batch", render: (record) => findLabel(data.batches, record.batchId, "name") },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "enrollment",
      showProfile: true,
    },
    testimonials: {
      title: "Testimonials",
      description: "Edit fictional placeholder quotes in draft state. These samples are not real learner statements and cannot be published from this preview.",
      fields: [
        { key: "author", label: "Sample display name", required: true, maxLength: 80 },
        { key: "role", label: "Sample role/course", maxLength: 100 },
        { key: "quote", label: "Quote · placeholder text", type: "textarea", required: true, maxLength: 600 },
        { key: "rating", label: "Illustrative rating", type: "number", min: 1, max: 5 },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "In review", "Published"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "author", label: "Sample author" },
        { key: "quote", label: "Quote", render: (record) => record.quote },
        { key: "rating", label: "Rating", render: (record) => `${record.rating}/5 · illustrative` },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "testimonial",
    },
    faqs: {
      title: "FAQs",
      description: "Manage draft FAQ entries for a future CMS connection. Edits here do not change the public FAQ page.",
      fields: [
        { key: "question", label: "Question", required: true, maxLength: 180 },
        { key: "answer", label: "Answer · draft", type: "textarea", required: true, maxLength: 1200 },
        { key: "category", label: "Category", maxLength: 60 },
        { key: "order", label: "Display order", type: "number", min: 1 },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "In review", "Published"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "question", label: "Question" },
        { key: "category", label: "Category" },
        { key: "order", label: "Order" },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "FAQ",
    },
    certificates: {
      title: "Certificates",
      description: "Manage sample certificate metadata only. No official credential is generated, issued, or verified.",
      fields: [
        { key: "studentId", label: "Student", type: "select", required: true, options: options.students },
        { key: "courseId", label: "Course", type: "select", required: true, options: options.courses },
        { key: "certificateCode", label: "Sample code", required: true, maxLength: 60 },
        { key: "issuedOn", label: "Sample date", type: "date", required: true },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Sample", options: ["Sample", "Draft", "Revoked · demo"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "certificateCode", label: "Sample code" },
        { key: "studentId", label: "Student", render: (record) => findLabel(data.students, record.studentId, "fullName") },
        { key: "courseId", label: "Course", render: (record) => findLabel(data.courses, record.courseId, "title") },
        { key: "issuedOn", label: "Sample date" },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "certificate",
      showProfile: true,
    },
    coupons: {
      title: "Coupon management",
      description: "Preview promotional record fields only. These codes do not apply discounts, affect checkout, or represent real offers.",
      fields: [
        { key: "code", label: "Sample code", required: true, maxLength: 32 },
        { key: "description", label: "Offer description", type: "textarea", maxLength: 300 },
        { key: "discountType", label: "Display discount type", type: "select", required: true, defaultValue: "Percent", options: ["Percent", "Fixed amount"].map((item) => ({ value: item, label: item })) },
        { key: "discountValue", label: "Illustrative value", type: "number", min: 0, required: true },
        { key: "expiresOn", label: "Sample expiry date", type: "date" },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "Active", "Paused", "Expired"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "code", label: "Sample code" },
        { key: "description", label: "Offer preview" },
        { key: "discountValue", label: "Illustrative value", render: (record) => `${record.discountType === "Percent" ? `${record.discountValue}%` : formatPreviewCurrency(record.discountValue, data.settings.displayCurrency)} · sample` },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "coupon",
    },
    websiteContent: {
      title: "Website content",
      description: "Edit draft copy blocks for a future CMS integration. This editor is isolated from the existing public Home and other public pages.",
      fields: [
        { key: "section", label: "Website section", required: true, maxLength: 80 },
        { key: "title", label: "Content label", required: true, maxLength: 120 },
        { key: "body", label: "Content body · draft", type: "textarea", required: true, maxLength: 2000, rows: 5 },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "In review", "Published"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "section", label: "Section" },
        { key: "title", label: "Content block" },
        { key: "body", label: "Draft copy", render: (record) => record.body },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "content entry",
    },
    banners: {
      title: "Banners",
      description: "Create sample banner metadata and external image references. File upload and public-site placement are not connected.",
      fields: [
        { key: "title", label: "Banner title", required: true, maxLength: 120 },
        { key: "placement", label: "Placement preview", type: "select", options: ["Home page", "Course catalogue", "About page", "Other"].map((item) => ({ value: item, label: item })) },
        { key: "imageUrl", label: "Image URL (optional)", type: "url", helpText: "Reference only; this does not upload a file." },
        { key: "startsOn", label: "Start date", type: "date" },
        { key: "endsOn", label: "End date", type: "date" },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "Scheduled", "Active", "Archived"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "title", label: "Banner" },
        { key: "placement", label: "Placement" },
        { key: "startsOn", label: "Starts" },
        { key: "endsOn", label: "Ends" },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "banner",
      showPreview: true,
    },
    announcements: {
      title: "Announcements",
      description: "Manage fictional announcement drafts. This preview does not email learners or publish a notification to any account.",
      fields: [
        { key: "title", label: "Announcement title", required: true, maxLength: 120 },
        { key: "message", label: "Message · draft", type: "textarea", required: true, maxLength: 1000 },
        { key: "audience", label: "Audience preview", type: "select", options: ["All learners", "Students", "Instructors", "Selected batch"].map((item) => ({ value: item, label: item })) },
        { key: "publishOn", label: "Sample publish date", type: "date" },
        { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "Scheduled", "Published · demo", "Archived"].map((item) => ({ value: item, label: item })) },
      ],
      columns: [
        { key: "title", label: "Announcement" },
        { key: "audience", label: "Audience" },
        { key: "publishOn", label: "Sample date" },
        { key: "status", label: "Status", badge: true },
      ],
      entityLabel: "announcement",
    },
  };

  const renderCollection = (collection) => {
    const config = collectionConfigs[collection];
    const records = data[collection];
    return (
      <AdminCollectionManager
        key={collection}
        title={config.title}
        description={config.description}
        records={records}
        fields={config.fields}
        columns={config.columns}
        entityLabel={config.entityLabel}
        onSave={(record) => saveCollectionRecord(collection, record)}
        onDelete={(record) => deleteCollectionRecord(collection, record)}
        onMove={config.onMove}
        onDuplicate={config.allowDuplicate ? (record) => duplicateRecord(collection, record) : undefined}
        onView={config.showProfile || config.showPreview ? () => {} : undefined}
        storageBlocked={storageBlocked}
        defaultSortKey={config.defaultSortKey}
        getSearchText={collection === "students"
          ? (record) => `${record.fullName} ${record.email} ${findLabel(data.courses, record.courseId, "title")} ${findLabel(data.batches, record.batchId, "name")} ${record.status}`
          : collection === "enrollments"
            ? (record) => `${findLabel(data.students, record.studentId, "fullName")} ${findLabel(data.courses, record.courseId, "title")} ${findLabel(data.batches, record.batchId, "name")} ${record.status}`
            : collection === "courses"
              ? (record) => `${record.title} ${record.sku} ${record.slug} ${findLabel(data.categories, record.categoryId, "name")} ${record.status}`
              : undefined}
      />
    );
  };

  const updateBatch = (record) => saveCollectionRecord("batches", record);
  const deleteBatch = (record) => deleteCollectionRecord("batches", record);

  const renderActiveSection = () => {
    if (activeSection === "overview") return <AdminOverview data={data} onSectionChange={setActiveSection} />;
    if (activeSection === "course-builder" || activeSection === "modules-lectures") {
      return (
        <CourseBuilder
          title={activeSection === "modules-lectures" ? "Modules & lectures" : "Course builder"}
          courses={data.courses}
          onUpdateCourse={updateCourseModules}
          storageBlocked={storageBlocked}
        />
      );
    }
    if (activeSection === "media") return <MediaLibrary />;
    if (activeSection === "batches") return <BatchesAndSchedule data={data} onSave={updateBatch} onDelete={deleteBatch} storageBlocked={storageBlocked} timezone={data.settings.timezone} />;
    if (activeSection === "settings") {
      return (
        <AdminSettings
          settings={data.settings}
          onSave={saveSettings}
          onReset={resetDemoData}
          storageBlocked={storageBlocked}
          storageError={storageError}
        />
      );
    }
    if (activeSection === "courses") return renderCollection("courses");
    if (activeSection === "categories") return renderCollection("categories");
    if (activeSection === "instructors") return renderCollection("instructors");
    if (activeSection === "students") return renderCollection("students");
    if (activeSection === "enrollments") return renderCollection("enrollments");
    if (activeSection === "testimonials") return renderCollection("testimonials");
    if (activeSection === "faqs") return renderCollection("faqs");
    if (activeSection === "certificates") return renderCollection("certificates");
    if (activeSection === "placements") {
      return (
        <PlacementsManagement
          data={data}
          onSave={saveCollectionRecord}
          onDelete={deleteCollectionRecord}
          storageBlocked={storageBlocked}
        />
      );
    }
    if (activeSection === "coupons") return renderCollection("coupons");
    if (activeSection === "website-content") return renderCollection("websiteContent");
    if (activeSection === "banners") return renderCollection("banners");
    if (activeSection === "announcements") return renderCollection("announcements");
    return <AdminOverview data={data} onSectionChange={setActiveSection} />;
  };

  return (
    <AdminCmsLayout
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      activity={data.activity}
      storageError={storageError}
      siteLabel={data.settings.siteLabel}
    >
      {renderActiveSection()}
    </AdminCmsLayout>
  );
}

export default AdminDashboard;
