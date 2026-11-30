package in.theharkerschool.server.controller;

import in.theharkerschool.server.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminSuperController {

    private final AuthService authService;

    public AdminSuperController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping("/users")
    public ResponseEntity<?> listAllUsers(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String classOrDepartment
    ) {
        return ResponseEntity.ok(authService.getAllUsersForAdmin(role, classOrDepartment));
    }

    @PutMapping("/users/{id}/approve")
    public ResponseEntity<?> updateApproval(
            @PathVariable String id,
            @RequestBody Map<String, Object> body
    ) {
        boolean approved = body.get("approved") == null || Boolean.parseBoolean(body.get("approved").toString());
        try {
            return ResponseEntity.ok(Map.of(
                    "message", approved ? "User access granted by Admin." : "User access revoked by Admin.",
                    "user", authService.setUserApproval(id, approved)
            ));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("message", ex.getMessage()));
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable String id) {
        authService.deleteUserById(id);
        return ResponseEntity.ok(Map.of("message", "User deleted."));
    }
}
