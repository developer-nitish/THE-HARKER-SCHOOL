package in.theharkerschool.server.service;

import in.theharkerschool.server.model.*;
import in.theharkerschool.server.repository.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class StudentPortalService {

    private final NoticePostRepository noticeRepository;
    private final StudentResultRepository resultRepository;
    private final AssignmentItemRepository assignmentRepository;
    private final QuizItemRepository quizRepository;
    private final ComplaintItemRepository complaintRepository;
    private final ClassScheduleItemRepository scheduleRepository;

    public StudentPortalService(
            NoticePostRepository noticeRepository,
            StudentResultRepository resultRepository,
            AssignmentItemRepository assignmentRepository,
            QuizItemRepository quizRepository,
            ComplaintItemRepository complaintRepository,
            ClassScheduleItemRepository scheduleRepository
    ) {
        this.noticeRepository = noticeRepository;
        this.resultRepository = resultRepository;
        this.assignmentRepository = assignmentRepository;
        this.quizRepository = quizRepository;
        this.complaintRepository = complaintRepository;
        this.scheduleRepository = scheduleRepository;
    }

    public Map<String, Object> getStudentDashboardData(String registrationNumber) {
        Map<String, Object> data = new HashMap<>();
        data.put("notices", noticeRepository.findAllByOrderByCreatedAtDesc());
        data.put("assignments", assignmentRepository.findAllByOrderByCreatedAtDesc());
        data.put("quizzes", quizRepository.findAllByOrderByCreatedAtDesc());
        data.put("schedules", scheduleRepository.findAllByOrderByCreatedAtAsc());

        if (registrationNumber != null && !registrationNumber.isBlank()) {
            String cleanReg = registrationNumber.trim().toUpperCase();
            List<StudentResult> studentResults =
                    resultRepository.findByRegistrationNumberIgnoreCaseOrderByPublishedAtDesc(cleanReg);
            data.put("results", studentResults.isEmpty() ? resultRepository.findAllByOrderByPublishedAtDesc() : studentResults);
            data.put("complaints", complaintRepository.findByRegistrationNumberIgnoreCaseOrderByCreatedAtDesc(cleanReg));
        } else {
            data.put("results", resultRepository.findAllByOrderByPublishedAtDesc());
            data.put("complaints", complaintRepository.findAllByOrderByCreatedAtDesc());
        }
        return data;
    }

    public NoticePost publishNotice(Map<String, Object> req) {
        String title = clean(req.get("title"));
        String description = clean(req.get("description"));
        if (title.isEmpty() || description.isEmpty()) {
            throw new IllegalArgumentException("Notice title aur description zaroori hai.");
        }
        NoticePost notice = new NoticePost();
        notice.setTitle(title);
        notice.setCategory(defaultIfBlank(clean(req.get("category")), "School Notice"));
        notice.setTargetAudience(defaultIfBlank(clean(req.get("targetAudience")), "All Students"));
        notice.setDescription(description);
        notice.setPublishedBy(defaultIfBlank(clean(req.get("publishedBy")), "Admin / Faculty"));
        notice.setCreatedAt(Instant.now());
        return noticeRepository.save(notice);
    }

    public StudentResult publishResult(Map<String, Object> req) {
        String regNo = clean(req.get("registrationNumber")).toUpperCase();
        String studentName = clean(req.get("studentName"));
        String className = clean(req.get("className"));
        if (regNo.isEmpty() || studentName.isEmpty() || className.isEmpty()) {
            throw new IllegalArgumentException("Registration Number, Student Name, aur Class zaroori hai.");
        }

        double obtained = parseDouble(req.get("marksObtained"), -1);
        double maxMarks = parseDouble(req.get("maxMarks"), 100);
        if (obtained < 0 || maxMarks <= 0 || obtained > maxMarks) {
            throw new IllegalArgumentException("Valid marks enter karein (0 <= marksObtained <= maxMarks).");
        }

        double percentage = Math.round(((obtained / maxMarks) * 100.0) * 100.0) / 100.0;
        String grade = percentage >= 90 ? "A+"
                : percentage >= 80 ? "A"
                : percentage >= 70 ? "B+"
                : percentage >= 60 ? "B"
                : percentage >= 45 ? "C"
                : percentage >= 33 ? "D" : "F";

        StudentResult result = new StudentResult();
        result.setRegistrationNumber(regNo);
        result.setStudentName(studentName);
        result.setClassName(className);
        result.setExamTerm(defaultIfBlank(clean(req.get("examTerm")), "Term Exam"));
        result.setSubject(defaultIfBlank(clean(req.get("subject")), "Overall"));
        result.setMarksObtained(obtained);
        result.setMaxMarks(maxMarks);
        result.setPercentage(percentage);
        result.setGrade(grade);
        result.setStatus(percentage >= 33.0 ? "PASS" : "NEEDS IMPROVEMENT");
        result.setPublishedBy(defaultIfBlank(clean(req.get("publishedBy")), "Admin / Faculty"));
        result.setPublishedAt(Instant.now());
        return resultRepository.save(result);
    }

    public AssignmentItem createAssignment(Map<String, Object> req) {
        String title = clean(req.get("title"));
        String subject = clean(req.get("subject"));
        if (title.isEmpty() || subject.isEmpty()) {
            throw new IllegalArgumentException("Assignment title aur subject zaroori hai.");
        }
        AssignmentItem item = new AssignmentItem();
        item.setTitle(title);
        item.setSubject(subject);
        item.setClassName(defaultIfBlank(clean(req.get("className")), "All Classes"));
        item.setDueDate(defaultIfBlank(clean(req.get("dueDate")), "Upcoming"));
        item.setDescription(clean(req.get("description")));
        item.setStatus(defaultIfBlank(clean(req.get("status")), "Pending"));
        item.setAssignedBy(defaultIfBlank(clean(req.get("assignedBy")), "Faculty"));
        item.setCreatedAt(Instant.now());
        return assignmentRepository.save(item);
    }

    public QuizItem createQuiz(Map<String, Object> req) {
        String title = clean(req.get("title"));
        String subject = clean(req.get("subject"));
        if (title.isEmpty() || subject.isEmpty()) {
            throw new IllegalArgumentException("Quiz title aur subject zaroori hai.");
        }
        QuizItem item = new QuizItem();
        item.setTitle(title);
        item.setSubject(subject);
        item.setClassName(defaultIfBlank(clean(req.get("className")), "All Classes"));
        item.setQuizDate(defaultIfBlank(clean(req.get("quizDate")), "Scheduled"));
        item.setTotalQuestions((int) parseDouble(req.get("totalQuestions"), 10));
        item.setScoreOrStatus(defaultIfBlank(clean(req.get("scoreOrStatus")), "Open"));
        item.setCreatedBy(defaultIfBlank(clean(req.get("createdBy")), "Faculty"));
        item.setCreatedAt(Instant.now());
        return quizRepository.save(item);
    }

    public ComplaintItem submitComplaint(Map<String, Object> req) {
        String subject = clean(req.get("subject"));
        String message = clean(req.get("message"));
        if (subject.isEmpty() || message.isEmpty()) {
            throw new IllegalArgumentException("Complaint subject aur message zaroori hai.");
        }
        ComplaintItem item = new ComplaintItem();
        item.setRegistrationNumber(clean(req.get("registrationNumber")).toUpperCase());
        item.setStudentName(defaultIfBlank(clean(req.get("studentName")), "Student"));
        item.setClassName(clean(req.get("className")));
        item.setCategory(defaultIfBlank(clean(req.get("category")), "General"));
        item.setSubject(subject);
        item.setMessage(message);
        item.setStatus("Submitted");
        item.setCreatedAt(Instant.now());
        return complaintRepository.save(item);
    }

    public ClassScheduleItem createSchedule(Map<String, Object> req) {
        String dayOfWeek = clean(req.get("dayOfWeek"));
        String timeSlot = clean(req.get("timeSlot"));
        String subject = clean(req.get("subject"));
        if (dayOfWeek.isEmpty() || timeSlot.isEmpty() || subject.isEmpty()) {
            throw new IllegalArgumentException("Day, Time Slot, aur Subject zaroori hai.");
        }
        ClassScheduleItem item = new ClassScheduleItem();
        item.setDayOfWeek(dayOfWeek);
        item.setTimeSlot(timeSlot);
        item.setSubject(subject);
        item.setClassName(defaultIfBlank(clean(req.get("className")), "All Classes"));
        item.setTeacherName(defaultIfBlank(clean(req.get("teacherName")), "Faculty"));
        item.setRoomOrLab(defaultIfBlank(clean(req.get("roomOrLab")), "Classroom"));
        item.setCreatedAt(Instant.now());
        return scheduleRepository.save(item);
    }

    private double parseDouble(Object val, double fallback) {
        if (val == null) return fallback;
        try {
            return Double.parseDouble(val.toString().trim());
        } catch (NumberFormatException ex) {
            return fallback;
        }
    }

    private String clean(Object val) {
        return val == null ? "" : val.toString().trim();
    }

    private String defaultIfBlank(String val, String fallback) {
        return val.isEmpty() ? fallback : val;
    }
}
