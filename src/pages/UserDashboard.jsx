import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  CircleHelp,
  ClipboardList,
  GraduationCap,
  Layers3,
  LayoutDashboard,
  Play,
  Settings,
  Trophy,
  UserRound,
} from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import {
  AchievementsSection,
  AssignmentsResourcesSection,
  BatchesSection,
  CertificatesSection,
  CoursesSection,
  EmptyState,
  HelpSupportSection,
  LearningRoomSection,
  NotificationsSection,
  OverviewSection,
  ProfileSection,
  SettingsSection,
  StudentDialog,
} from "../components/student/StudentPortalViews";
import {
  StudentSchedule,
} from "../components/student/StudentSchedule";
import { readAdminCmsData } from "../utils/adminCmsStorage";
import {
  getNextBatchClass,
  getUpcomingBatchItems,
} from "../utils/studentSchedule";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "my-courses", label: "My Courses", icon: BookOpen },
  { id: "learning-room", label: "Learning Room", icon: Play },
  { id: "my-batches", label: "My Batches", icon: Layers3 },
  { id: "class-schedule", label: "Class Schedule", icon: CalendarDays },
  { id: "assignments-resources", label: "Assignments & Resources", icon: ClipboardList },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "my-profile", label: "My Profile", icon: UserRound },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "help-support", label: "Help & Support", icon: CircleHelp },
];

const sectionTitles = {
  overview: "Your learning, at a glance",
  "my-courses": "My Courses",
  "learning-room": "Learning Room",
  "my-batches": "My Batches",
  "class-schedule": "Class Schedule",
  "assignments-resources": "Assignments & Resources",
  certificates: "Certificates",
  achievements: "Achievements",
  notifications: "Notifications",
  "my-profile": "My Profile",
  settings: "Settings",
  "help-support": "Help & Support",
};

function getCourseLessons(course) {
  if (!Array.isArray(course.modules)) return [];
  return course.modules.flatMap((module) =>
    Array.isArray(module.lectures)
      ? module.lectures.map((lecture) => ({
          ...lecture,
          moduleId: module.id,
          moduleTitle: module.title,
        }))
      : []
  );
}

function clampProgress(value) {
  const progress = Number(value);
  return Number.isFinite(progress) ? Math.max(0, Math.min(100, Math.round(progress))) : 0;
}

function UserDashboard() {
  const [cmsRead] = useState(() => readAdminCmsData());
  const cmsData = cmsRead.data;
  const learner = cmsData.students.find((student) => student.id === "student-01") ?? cmsData.students[0] ?? null;
  const enrollments = useMemo(
    () => learner
      ? cmsData.enrollments.filter((enrollment) => enrollment.studentId === learner.id)
      : [],
    [cmsData.enrollments, learner]
  );
  const [completedByEnrollment, setCompletedByEnrollment] = useState(() =>
    Object.fromEntries(
      enrollments.map((enrollment) => [
        enrollment.id,
        Array.isArray(enrollment.completedLectureIds)
          ? [...enrollment.completedLectureIds]
          : [],
      ])
    )
  );
  const courseItems = useMemo(
    () =>
      enrollments.flatMap((enrollment) => {
        const course = cmsData.courses.find((item) => item.id === enrollment.courseId);
        if (!course) return [];
        const lessons = getCourseLessons(course);
        const allLessonIds = new Set(lessons.map((lesson) => lesson.id));
        const savedIds = completedByEnrollment[enrollment.id] ??
          (Array.isArray(enrollment.completedLectureIds)
            ? enrollment.completedLectureIds
            : []);
        const completedLessonIds = savedIds.filter((id) => allLessonIds.has(id));
        const batch = cmsData.batches.find((item) => item.id === enrollment.batchId) ?? null;
        const instructor = cmsData.instructors.find(
          (item) => item.id === (batch?.instructorId ?? course.instructorId)
        ) ?? null;
        return [
          {
            enrollment,
            course,
            batch,
            instructor,
            lessons,
            completedLessonIds,
            completedCount: completedLessonIds.length,
            progress: lessons.length
              ? clampProgress((completedLessonIds.length / lessons.length) * 100)
              : clampProgress(learner?.progress),
          },
        ];
      }),
    [cmsData.batches, cmsData.courses, cmsData.instructors, completedByEnrollment, enrollments, learner]
  );
  const linkedBatches = courseItems.flatMap((item) =>
    item.batch
      ? [{
          batch: item.batch,
          course: item.course,
          instructor: item.instructor,
        }]
      : []
  );
  const upcomingRecord = getUpcomingBatchItems(linkedBatches)[0];
  const upcomingClass = upcomingRecord
    ? { ...upcomingRecord, ...upcomingRecord.nextClass }
    : null;
  const [activeSection, setActiveSection] = useState("overview");
  const [activeCourseId, setActiveCourseId] = useState(courseItems[0]?.course.id ?? "");
  const [selectedLessonId, setSelectedLessonId] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [submissions, setSubmissions] = useState({});
  const [readNotificationIds, setReadNotificationIds] = useState([]);
  const [initialProfile] = useState(() => ({
    name: learner?.fullName ?? "Sample Learner",
    email: learner?.email ?? "learner@example.test",
    phone: "00000 00000",
    learningPreference: "Short lessons",
  }));
  const [profile, setProfile] = useState(initialProfile);
  const [appliedProfile, setAppliedProfile] = useState(initialProfile);
  const [preferences, setPreferences] = useState({
    classReminders: true,
    courseNudges: true,
    weeklyDigest: false,
  });
  const [profileNotice, setProfileNotice] = useState("");
  const [settingsNotice, setSettingsNotice] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const objectUrlRef = useRef("");

  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    },
    []
  );

  const totalLessonCount = courseItems.reduce((total, item) => total + item.lessons.length, 0);
  const totalCompletedCount = courseItems.reduce((total, item) => total + item.completedCount, 0);
  const overallProgress = totalLessonCount
    ? clampProgress((totalCompletedCount / totalLessonCount) * 100)
    : courseItems.length
      ? clampProgress(courseItems.reduce((total, item) => total + item.progress, 0) / courseItems.length)
      : 0;
  const recentActivity = courseItems.flatMap((item) =>
    item.lessons
      .filter((lesson) => item.completedLessonIds.includes(lesson.id))
      .map((lesson) => ({ lesson, course: item.course }))
  ).slice(-3).reverse();
  const announcements = cmsData.announcements.filter((announcement) => announcement.status === "Draft");
  const notifications = [
    ...(upcomingClass
      ? [{
          id: `class-${upcomingClass.batch.id}`,
          kind: "Class schedule",
          title: `Upcoming sample class · ${upcomingClass.batch.name}`,
          detail: `${upcomingClass.course?.title ?? "Linked course"} class schedule preview. No meeting room is configured.`,
          dateLabel: upcomingClass.dateLabel,
          destination: "class-schedule",
        }]
      : []),
    ...announcements.slice(0, 1).map((announcement) => ({
      id: announcement.id,
      kind: "Announcement draft",
      title: announcement.title,
      detail: announcement.message,
      dateLabel: announcement.publishOn || "Draft date not configured",
      destination: "overview",
    })),
    ...(courseItems.length
      ? [{
          id: "learning-reminder-sample",
          kind: "Learning reminder",
          title: "Pick up where you left off",
          detail: "A local preview reminder based on the sample course catalogue.",
          dateLabel: "Sample reminder",
          destination: "learning-room",
        }]
      : []),
  ];
  const unreadCount = notifications.filter(
    (notification) => !readNotificationIds.includes(notification.id)
  ).length;

  const navigateTo = (sectionId, courseId) => {
    if (courseId) {
      setActiveCourseId(courseId);
      setSelectedLessonId("");
    }
    setActiveSection(sectionId);
  };

  const continueCourse = (courseId) => {
    const item = courseItems.find((courseItem) => courseItem.course.id === courseId);
    setActiveCourseId(courseId);
    setSelectedLessonId(
      item?.lessons.find((lesson) => !item.completedLessonIds.includes(lesson.id))?.id ??
        item?.lessons[0]?.id ??
        ""
    );
    setActiveSection("learning-room");
  };

  const selectLesson = (courseId, lessonId) => {
    setActiveCourseId(courseId);
    setSelectedLessonId(lessonId);
  };

  const toggleLessonComplete = (enrollmentId, lessonId) => {
    setCompletedByEnrollment((current) => {
      const currentIds = current[enrollmentId] ?? [];
      const nextIds = currentIds.includes(lessonId)
        ? currentIds.filter((id) => id !== lessonId)
        : [...currentIds, lessonId];
      return { ...current, [enrollmentId]: nextIds };
    });
  };

  const toggleNotificationRead = (id) => {
    setReadNotificationIds((current) =>
      current.includes(id)
        ? current.filter((readId) => readId !== id)
        : [...current, id]
    );
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    if (!profile.name.trim() || !profile.email.trim()) {
      setProfileNotice("Enter a sample name and email display value before applying.");
      return;
    }
    const updatedProfile = {
      ...profile,
      name: profile.name.trim(),
      email: profile.email.trim(),
    };
    setProfile(updatedProfile);
    setAppliedProfile(updatedProfile);
    setProfileNotice("Profile preview applied for this page session only. Nothing was saved or sent.");
  };

  const handlePhotoChange = (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      setProfileNotice("Choose an image under 5 MB. No file was uploaded.");
      event.currentTarget.value = "";
      return;
    }
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = URL.createObjectURL(file);
    setPhotoUrl(objectUrlRef.current);
    setProfileNotice("Local image preview ready. It will be cleared when you leave this page.");
  };

  const title = sectionTitles[activeSection] ?? sectionTitles.overview;
  const activeCourse = courseItems.find((item) => item.course.id === activeCourseId) ?? courseItems[0];

  let section;
  switch (activeSection) {
    case "my-courses":
      section = (
        <CoursesSection
          courses={courseItems}
          onContinue={continueCourse}
          onDetails={setSelectedCourse}
        />
      );
      break;
    case "learning-room":
      section = (
        <LearningRoomSection
          courses={courseItems}
          activeCourseId={activeCourse?.course.id ?? ""}
          onCourseChange={(courseId) => {
            setActiveCourseId(courseId);
            setSelectedLessonId("");
          }}
          selectedLessonId={selectedLessonId}
          onLessonSelect={selectLesson}
          onToggleComplete={toggleLessonComplete}
        />
      );
      break;
    case "my-batches":
      section = (
        <BatchesSection
          batches={linkedBatches.map((item) => ({
            ...item,
            nextClass: getNextBatchClass(item.batch),
          }))}
          onNavigate={navigateTo}
        />
      );
      break;
    case "class-schedule":
      section = <StudentSchedule batches={linkedBatches} />;
      break;
    case "assignments-resources":
      section = (
        <AssignmentsResourcesSection
          courses={courseItems}
          submissions={submissions}
          onToggleSubmission={(id, value) =>
            setSubmissions((current) => ({ ...current, [id]: value }))
          }
        />
      );
      break;
    case "certificates":
      section = (
        <CertificatesSection
          certificates={cmsData.certificates.filter(
            (certificate) => certificate.studentId === learner?.id
          )}
          courses={courseItems}
        />
      );
      break;
    case "achievements":
      section = (
        <AchievementsSection
          progress={overallProgress}
          completedLessonCount={totalCompletedCount}
          totalLessons={totalLessonCount}
        />
      );
      break;
    case "notifications":
      section = (
        <NotificationsSection
          notifications={notifications}
          readIds={readNotificationIds}
          onToggleRead={toggleNotificationRead}
          onReadAll={() => setReadNotificationIds(notifications.map((item) => item.id))}
          onNavigate={navigateTo}
        />
      );
      break;
    case "my-profile":
      section = (
        <ProfileSection
          profile={appliedProfile}
          draftProfile={profile}
          setProfile={setProfile}
          photoUrl={photoUrl}
          onPhotoChange={handlePhotoChange}
          onApply={handleProfileSubmit}
          notice={profileNotice}
        />
      );
      break;
    case "settings":
      section = (
        <SettingsSection
          preferences={preferences}
          setPreferences={setPreferences}
          notice={settingsNotice}
          setNotice={setSettingsNotice}
        />
      );
      break;
    case "help-support":
      section = (
        <HelpSupportSection
          faqs={cmsData.faqs.filter((faq) => faq.status === "Draft")}
        />
      );
      break;
    default:
      section = (
        <OverviewSection
          studentName={appliedProfile.name}
          courses={courseItems}
          overallProgress={overallProgress}
          learningHours="24.5"
          upcomingClass={upcomingClass}
          recentActivity={recentActivity}
          announcement={announcements[0] ?? null}
          onNavigate={navigateTo}
        />
      );
      break;
  }

  return (
    <DashboardLayout
      badge="DEMO / LOCAL PREVIEW"
      title={title}
      description="Fictional learner data · temporary frontend interactions"
      navigation={navigation}
      activeSection={activeSection}
      onSectionChange={navigateTo}
      unreadCount={unreadCount}
    >
      {cmsRead.storageError && (
        <div role="alert" className="mb-5 rounded-xl border border-[#F0D8D5] bg-[#FFFBFA] px-4 py-3 text-xs leading-5 text-[#8F3C43]">
          {cmsRead.storageError}
        </div>
      )}
      {!learner ? (
        <EmptyState
          icon={GraduationCap}
          title="No student preview records"
          description="The Admin CMS preview does not currently contain a learner record. No account is created for this demo."
        />
      ) : (
        section
      )}
      {selectedCourse && (
        <StudentDialog
          title={`${selectedCourse.course.title} · course preview`}
          onClose={() => setSelectedCourse(null)}
        >
          <div className="space-y-4">
            <p className="text-sm leading-6 text-[#68748B]">
              {selectedCourse.course.shortDesc || selectedCourse.course.about || "No course description is available in this sample record."}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Instructor", selectedCourse.instructor?.fullName ?? "Not assigned in this preview"],
                ["Linked batch", selectedCourse.batch?.name ?? "No linked batch"],
                ["Enrollment status", `${selectedCourse.enrollment.status} · demo`],
                ["Lesson progress", `${selectedCourse.completedCount} of ${selectedCourse.lessons.length} lessons · ${selectedCourse.progress}%`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-[#F7F7FB] p-3">
                  <p className="text-[9px] font-black uppercase tracking-wider text-[#8791A5]">{label}</p>
                  <p className="mt-1 break-words text-xs font-extrabold leading-5 text-[#34415B]">{value}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                continueCourse(selectedCourse.course.id);
                setSelectedCourse(null);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF665B] to-[#F39A88] px-4 py-2.5 text-xs font-black text-[#291C2B] hover:brightness-105"
            >
              <Play size={14} aria-hidden="true" /> Open Learning Room
            </button>
            <p className="text-[10px] leading-5 text-[#8992A4]">
              Details are read from this browser's Admin CMS preview. This action does not enroll a learner or save progress.
            </p>
          </div>
        </StudentDialog>
      )}
    </DashboardLayout>
  );
}

export default UserDashboard;
