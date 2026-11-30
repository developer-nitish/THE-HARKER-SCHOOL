package in.theharkerschool.server.service;

import in.theharkerschool.server.model.UserAccount;
import in.theharkerschool.server.model.UserRole;
import in.theharkerschool.server.repository.UserAccountRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    private final UserAccountRepository repository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final SecureRandom random = new SecureRandom();

    public AuthService(UserAccountRepository repository) {
        this.repository = repository;
    }

    public Map signup(Map req) {
        String regNo = cleanUpper(str(req.get("registrationNumber")));
        String mobile = cleanMobile(str(req.get("mobileNumber")));
        String fullName = cleanText(str(req.get("fullName")));
        String email = cleanText(str(req.get("email"))).toLowerCase();
        String classOrDept = cleanText(str(req.get("classOrDepartment")));
        String password = str(req.get("password"));
        String roleRaw = cleanUpper(str(req.get("role")));

        if (regNo.length() < 3) {
            throw new IllegalArgumentException("Registration Number kam se kam 3 characters ka hona chahiye.");
        }
        if (!mobile.matches("^[6-9][0-9]{9}$")) {
            throw new IllegalArgumentException("Valid 10-digit Indian Mobile Number enter karein.");
        }
        if (fullName.length() < 2) {
            throw new IllegalArgumentException("Full Name zaroori hai.");
        }
        if (password.length() < 6) {
            throw new IllegalArgumentException("Password kam se kam 6 characters ka hona chahiye.");
        }

        if (repository.existsByRegistrationNumber(regNo)) {
            throw new IllegalStateException("Yeh Registration Number pehle se registered hai.");
        }
        if (repository.existsByMobileNumber(mobile)) {
            throw new IllegalStateException("Yeh Mobile Number pehle se registered hai.");
        }

        UserRole role;
        try {
            role = roleRaw.isEmpty() ? UserRole.STUDENT : UserRole.valueOf(roleRaw);
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException("Invalid role. Allowed: STUDENT, FACULTY, PARENT, ADMIN.");
        }

        boolean autoApproved = (role == UserRole.STUDENT || role == UserRole.PARENT || role == UserRole.ADMIN);

        Instant now = Instant.now();
        UserAccount user = new UserAccount();
        user.setRegistrationNumber(regNo);
        user.setMobileNumber(mobile);
        user.setFullName(fullName);
        user.setEmail(email);
        user.setClassOrDepartment(classOrDept);
        user.setRole(role);
        user.setApprovedByAdmin(autoApproved);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setCreatedAt(now);
        user.setUpdatedAt(now);

        UserAccount saved = repository.save(user);

        Map response = new HashMap();
        response.put(
                "message",
                autoApproved
                        ? "Account created successfully."
                        : "Teacher/Staff account registered. Admin approval ke baad hi access milega."
        );
        response.put("user", sanitizeUser(saved));
        return response;
    }

    public Map login(Map req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );
        String password = str(req.get("password"));
        String roleRaw = cleanUpper(str(req.get("role")));

        if (identifier.isEmpty() || password.isBlank()) {
            throw new IllegalArgumentException("Registration Number, Mobile Number, ya Email aur Password zaroori hain.");
        }

        Optional userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("Account nahi mila. Registration Number, Mobile Number, ya Email check karein.");
        }

        UserAccount user = (UserAccount) userOpt.get();

        if (!roleRaw.isEmpty()) {
            UserRole requestedRole;
            try {
                requestedRole = UserRole.valueOf(roleRaw);
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException("Invalid role selected.");
            }
            if (user.getRole() != requestedRole) {
                throw new IllegalArgumentException(
                        "Yeh account " + user.getRole() + " ke roop mein registered hai, " + requestedRole + " ke roop mein nahi."
                );
            }
        }

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid password.");
        }

        if (user.getRole() == UserRole.FACULTY && !user.isApprovedByAdmin()) {
            throw new IllegalStateException("Aapka Teacher/Staff account abhi Admin approval ke liye pending hai. Admin allow karega tabhi access milega.");
        }

        String rawToken = user.getRegistrationNumber() + ":" + user.getRole().name() + ":" + Instant.now().toEpochMilli();
        String token = Base64.getEncoder().encodeToString(rawToken.getBytes(StandardCharsets.UTF_8));

        Map response = new HashMap();
        response.put("message", "Login successful.");
        response.put("token", token);
        response.put("user", sanitizeUser(user));
        return response;
    }

    public List getAllUsersForAdmin(String roleFilter, String classFilter) {
        List all = repository.findAll();
        List output = new ArrayList();

        for (int i = all.size() - 1; i >= 0; i--) {
            UserAccount u = (UserAccount) all.get(i);
            if (roleFilter != null && !roleFilter.isBlank() && !"ALL".equalsIgnoreCase(roleFilter.trim())) {
                if (u.getRole() == null || !u.getRole().name().equalsIgnoreCase(roleFilter.trim())) {
                    continue;
                }
            }
            if (classFilter != null && !classFilter.isBlank() && !"ALL".equalsIgnoreCase(classFilter.trim())) {
                String cd = u.getClassOrDepartment() == null ? "" : u.getClassOrDepartment().toLowerCase();
                if (!cd.contains(classFilter.trim().toLowerCase())) {
                    continue;
                }
            }
            output.add(sanitizeUser(u));
        }
        return output;
    }

    public Map setUserApproval(String userId, boolean approved) {
        Optional opt = repository.findById(userId);
        if (opt.isEmpty()) {
            throw new IllegalArgumentException("User nahi mila.");
        }
        UserAccount user = (UserAccount) opt.get();
        user.setApprovedByAdmin(approved);
        user.setUpdatedAt(Instant.now());
        UserAccount saved = repository.save(user);
        return sanitizeUser(saved);
    }

    public void deleteUserById(String userId) {
        repository.deleteById(userId);
    }

    public Map requestPasswordReset(Map req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );

        if (identifier.isEmpty()) {
            throw new IllegalArgumentException("OTP ke liye Registration Number, Mobile Number, ya Email enter karein.");
        }

        Optional userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("No account found for this identifier.");
        }
        UserAccount user = (UserAccount) userOpt.get();

        String otp = String.format("%06d", random.nextInt(1_000_000));
        user.setResetOtp(otp);
        user.setResetOtpExpiry(Instant.now().plus(15, ChronoUnit.MINUTES));
        user.setUpdatedAt(Instant.now());
        repository.save(user);

        Map response = new HashMap();
        response.put("message", "Reset OTP generated (valid for 15 minutes).");
        response.put("registrationNumber", user.getRegistrationNumber());
        response.put("mobileNumber", user.getMobileNumber());
        response.put("resetOtp", otp);
        return response;
    }

    public Map resetPassword(Map req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );
        String otp = cleanText(str(req.get("otp")));
        String newPassword = str(req.get("newPassword"));

        if (identifier.isEmpty() || otp.isEmpty() || newPassword.length() < 6) {
            throw new IllegalArgumentException("Identifier, 6-digit OTP, and at least 6-character New Password are required.");
        }

        Optional userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("Account not found.");
        }
        UserAccount user = (UserAccount) userOpt.get();

        if (user.getResetOtp() == null || !user.getResetOtp().equals(otp)) {
            throw new IllegalArgumentException("Invalid OTP.");
        }

        if (user.getResetOtpExpiry() == null || Instant.now().isAfter(user.getResetOtpExpiry())) {
            throw new IllegalArgumentException("OTP has expired. Request a new OTP.");
        }

        user.setPasswordHash(passwordEncoder.encode(newPassword));
        user.setResetOtp(null);
        user.setResetOtpExpiry(null);
        user.setUpdatedAt(Instant.now());
        repository.save(user);

        Map response = new HashMap();
        response.put("message", "Password reset successful. You can now log in.");
        return response;
    }

    private Optional findByIdentifier(String rawIdentifier) {
        String trimmed = rawIdentifier.trim();
        if (trimmed.isEmpty()) {
            return Optional.empty();
        }

        if (trimmed.contains("@")) {
            Optional byEmail = repository.findByEmailIgnoreCase(trimmed.toLowerCase());
            if (byEmail.isPresent()) {
                return byEmail;
            }
        }

        String digits = cleanMobile(trimmed);
        if (digits.length() == 10) {
            Optional byMobile = repository.findByMobileNumber(digits);
            if (byMobile.isPresent()) {
                return byMobile;
            }
        }

        return repository.findByRegistrationNumber(trimmed.toUpperCase());
    }

    private Map sanitizeUser(UserAccount user) {
        Map map = new HashMap();
        map.put("id", user.getId());
        map.put("registrationNumber", user.getRegistrationNumber());
        map.put("mobileNumber", user.getMobileNumber());
        map.put("fullName", user.getFullName());
        map.put("email", user.getEmail());
        map.put("classOrDepartment", user.getClassOrDepartment());
        map.put("role", user.getRole() != null ? user.getRole().name() : "STUDENT");
        map.put("approvedByAdmin", user.isApprovedByAdmin());
        map.put("createdAt", user.getCreatedAt());
        return map;
    }

    private String str(Object val) {
        return val == null ? "" : val.toString();
    }

    private String firstNonEmpty(String... values) {
        for (String v : values) {
            if (v != null && !v.isBlank()) {
                return v.trim();
            }
        }
        return "";
    }

    private String cleanText(String val) {
        return val == null ? "" : val.trim();
    }

    private String cleanUpper(String val) {
        return val == null ? "" : val.trim().toUpperCase();
    }

    private String cleanMobile(String val) {
        return val == null ? "" : val.replaceAll("[^0-9]", "");
    }
}
