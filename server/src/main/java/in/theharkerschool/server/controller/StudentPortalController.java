package in.theharkerschool.server.controller;

import in.theharkerschool.server.service.StudentPortalService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class StudentPortalController {

    private final StudentPortalService service;

    public StudentPortalController(StudentPortalService service) {
        this.service = service;
    }

    @GetMapping("/student/dashboard")
    public ResponseEntity<Object> studentDashboard(
            @RequestParam(required = false) String registrationNumber
    ) {
        return ResponseEntity.ok(service.getStudentDashboardData(registrationNumber));
    }

    @GetMapping("/notices")
    public ResponseEntity<Object> listNotices() {
        return ResponseEntity.ok(service.getStudentDashboardData(null).get("notices"));
    }

    @GetMapping("/results")
    public ResponseEntity<Object> listResults(
            @RequestParam(required = false) String registrationNumber
    ) {
        return ResponseEntity.ok(service.getStudentDashboardData(registrationNumber).get("results"));
    }

    @PostMapping("/admin/notices")
    public ResponseEntity<Object> createNotice(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("notice", service.publishNotice(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @PostMapping("/admin/results")
    public ResponseEntity<Object> createResult(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("result", service.publishResult(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @PostMapping("/portal/assignments")
    public ResponseEntity<Object> createAssignment(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("assignment", service.createAssignment(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @PostMapping("/portal/quizzes")
    public ResponseEntity<Object> createQuiz(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("quiz", service.createQuiz(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @PostMapping("/student/complaints")
    public ResponseEntity<Object> createComplaint(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("complaint", service.submitComplaint(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @PostMapping("/portal/schedules")
    public ResponseEntity<Object> createSchedule(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("schedule", service.createSchedule(payload)));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }
}
