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
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

@Service
public class AuthService {

    private final UserAccountRepository repository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final SecureRandom random = new SecureRandom();

    public AuthService(UserAccountRepository repository) {
        this.repository = repository;
    }

    public Map<String, Object> signup(Map<String, Object> req) {
        String roleRaw = cleanUpper(str(req.get("role")));
        UserRole role;
        try {
            role = roleRaw.isEmpty() ? UserRole.STUDENT : UserRole.valueOf(roleRaw);
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException("Invalid role. Allowed: STUDENT, TEACHER, PARENT, STAFF, ADMIN.");
        }

        String fullName = cleanText(str(req.get("fullName")));
        String mobile = cleanMobile(str(req.get("mobileNumber")));
        String email = cleanText(str(req.get("email"))).toLowerCase();
        String password = str(req.get("password"));

        if (fullName.length() < 2) {
            throw new IllegalArgumentException("Full Name zaroori hai.");
        }
        if (!mobile.matches("^[6-9][0-9]{9}$")) {
            throw new IllegalArgumentException("Valid 10-digit Indian Mobile Number enter karein.");
        }
        if (password.length() < 6) {
            throw new IllegalArgumentException("Password kam se kam 6 characters ka hona chahiye.");
        }
        if (repository.existsByMobileNumber(mobile)) {
            throw new IllegalStateException("Yeh Mobile Number pehle se registered hai.");
        }

        String regNo = null;
        String employeeId = null;
        String className = firstNonEmpty(cleanText(str(req.get("className"))), cleanText(str(req.get("classOrDepartment"))));

        String dateOfBirth = null;
        String admissionDate = null;
        String parentMobileNumber = null;
        String bloodGroup = null;

        List<String> subjects = null;
        String dateOfJoining = null;
        String teacherMessage = null;
        String interests = null;
        String achievements = null;

        String sonMobileNumber = null;
        String occupation = null;

        String staffCategory = null;
        String workDetails = null;

        if (role == UserRole.STUDENT) {
            if (email.isEmpty()) {
                throw new IllegalArgumentException("Student ke liye Email/Gmail zaroori hai.");
            }
            regNo = cleanUpper(firstNonEmpty(str(req.get("registrationNumber")), str(req.get("identifier"))));
            if (regNo.length() < 3) {
                throw new IllegalArgumentException("Registration Number kam se kam 3 characters ka hona chahiye.");
            }
            if (repository.existsByRegistrationNumber(regNo)) {
                throw new IllegalStateException("Yeh Registration Number pehle se registered hai.");
            }

            dateOfBirth = cleanText(str(req.get("dateOfBirth")));
            admissionDate = cleanText(str(req.get("admissionDate")));
            parentMobileNumber = cleanMobile(str(req.get("parentMobileNumber")));
            bloodGroup = cleanUpper(str(req.get("bloodGroup")));

            if (dateOfBirth.isEmpty() || admissionDate.isEmpty() || className.isEmpty() || bloodGroup.isEmpty()) {
                throw new IllegalArgumentException("Date of Birth, Admission Date, Class aur Blood Group zaroori hain.");
            }
            if (!parentMobileNumber.matches("^[6-9][0-9]{9}$")) {
                throw new IllegalArgumentException("Valid 10-digit Parent Mobile Number enter karein.");
            }
        } else if (role == UserRole.TEACHER) {
            if (email.isEmpty()) {
                throw new IllegalArgumentException("Teacher ke liye Email zaroori hai.");
            }
            employeeId = cleanUpper(firstNonEmpty(str(req.get("employeeId")), str(req.get("registrationNumber"))));
            if (employeeId.length() < 2) {
                throw new IllegalArgumentException("Teacher ke liye Employee ID zaroori hai.");
            }
            if (repository.existsByEmployeeId(employeeId)) {
                throw new IllegalStateException("Yeh Employee ID pehle se registered hai.");
            }

            subjects = extractSubjects(req.get("subjects"));
            if (subjects.isEmpty()) {
                throw new IllegalArgumentException("Kam se kam ek Subject select ya add karein.");
            }
            dateOfJoining = cleanText(str(req.get("dateOfJoining")));
            if (className.isEmpty() || dateOfJoining.isEmpty()) {
                throw new IllegalArgumentException("Class aur Date of Joining zaroori hain.");
            }
            teacherMessage = cleanText(str(req.get("teacherMessage")));
            interests = cleanText(str(req.get("interests")));
            achievements = cleanText(str(req.get("achievements")));
        } else if (role == UserRole.PARENT) {
            sonMobileNumber = cleanMobile(str(req.get("sonMobileNumber")));
            occupation = cleanText(str(req.get("occupation")));
            if (!sonMobileNumber.matches("^[6-9][0-9]{9}$")) {
                throw new IllegalArgumentException("Valid 10-digit Son/Student Mobile Number enter karein.");
            }
            if (occupation.isEmpty()) {
                throw new IllegalArgumentException("Occupation zaroori hai.");
            }
        } else if (role == UserRole.STAFF) {
            employeeId = cleanUpper(firstNonEmpty(str(req.get("employeeId")), str(req.get("registrationNumber"))));
            staffCategory = cleanText(str(req.get("staffCategory")));
            workDetails = cleanText(str(req.get("workDetails")));
            if (employeeId.length() < 2) {
                throw new IllegalArgumentException("Staff ke liye Employee ID zaroori hai.");
            }
            if (repository.existsByEmployeeId(employeeId)) {
                throw new IllegalStateException("Yeh Employee ID pehle se registered hai.");
            }
            if (staffCategory.isEmpty() || workDetails.isEmpty()) {
                throw new IllegalArgumentException("Staff category aur Work details zaroori hain.");
            }
        } else if (role == UserRole.ADMIN) {
            if (email.isEmpty()) {
                throw new IllegalArgumentException("Admin ke liye Email zaroori hai.");
            }
        }

        boolean autoApproved = (role == UserRole.STUDENT || role == UserRole.PARENT || role == UserRole.ADMIN);

        Instant now = Instant.now();
        UserAccount user = new UserAccount();
        user.setRole(role);
        user.setFullName(fullName);
        user.setMobileNumber(mobile);
        user.setEmail(email);
        user.setRegistrationNumber(regNo);
        user.setEmployeeId(employeeId);
        user.setClassName(className);
        user.setClassOrDepartment(className);
        user.setApprovedByAdmin(autoApproved);
        user.setPasswordHash(passwordEncoder.encode(password));

        user.setDateOfBirth(dateOfBirth);
        user.setAdmissionDate(admissionDate);
        user.setParentMobileNumber(parentMobileNumber);
        user.setBloodGroup(bloodGroup);

        user.setSubjects(subjects);
        user.setDateOfJoining(dateOfJoining);
        user.setTeacherMessage(teacherMessage);
        user.setInterests(interests);
        user.setAchievements(achievements);

        user.setSonMobileNumber(sonMobileNumber);
        user.setOccupation(occupation);

        user.setStaffCategory(staffCategory);
        user.setWorkDetails(workDetails);

        user.setCreatedAt(now);
        user.setUpdatedAt(now);

        UserAccount saved = repository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put(
                "message",
                autoApproved
                        ? "Account created successfully."
                        : "Teacher/Staff account registered. Admin approval ke baad hi access milega."
        );
        response.put("user", sanitizeUser(saved));
        return response;
    }

    public Map<String, Object> login(Map<String, Object> req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("employeeId"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );
        String password = str(req.get("password"));
        String roleRaw = cleanUpper(str(req.get("role")));

        if (identifier.isEmpty() || password.isBlank()) {
            throw new IllegalArgumentException("Registration/Employee ID, Mobile Number, ya Email aur Password zaroori hain.");
        }

        Optional<UserAccount> userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("Account nahi mila. ID, Mobile Number, ya Email check karein.");
        }

        UserAccount user = userOpt.get();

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

        if ((user.getRole() == UserRole.TEACHER || user.getRole() == UserRole.STAFF) && !user.isApprovedByAdmin()) {
            throw new IllegalStateException("Aapka Teacher/Staff account abhi Admin approval ke liye pending hai. Admin allow karega tabhi access milega.");
        }

        String subjectId = firstNonEmpty(user.getRegistrationNumber(), user.getEmployeeId(), user.getMobileNumber());
        String rawToken = subjectId + ":" + user.getRole().name() + ":" + Instant.now().toEpochMilli();
        String token = Base64.getEncoder().encodeToString(rawToken.getBytes(StandardCharsets.UTF_8));

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful.");
        response.put("token", token);
        response.put("user", sanitizeUser(user));
        return response;
    }

public List getAllUsersForAdmin(String roleFilter, String classFilter) {
        List<UserAccount> all = repository.findAll();
        List output = new ArrayList();

        for (int i = all.size() - 1; i >= 0; i--) {
            UserAccount u = all.get(i);
            if (roleFilter != null && !roleFilter.isBlank() && !"ALL".equalsIgnoreCase(roleFilter.trim())) {
                if (u.getRole() == null || !u.getRole().name().equalsIgnoreCase(roleFilter.trim())) {
                    continue;
                }
            }
            if (classFilter != null && !classFilter.isBlank() && !"ALL".equalsIgnoreCase(classFilter.trim())) {
                String cd = firstNonEmpty(u.getClassName(), u.getClassOrDepartment()).toLowerCase();
                if (!cd.contains(classFilter.trim().toLowerCase())) {
                    continue;
                }
            }
            output.add(sanitizeUser(u));
        }
        return output;
    }

    public Map<String, Object> setUserApproval(String userId, boolean approved) {
        Optional<UserAccount> opt = repository.findById(userId);
        if (opt.isEmpty()) {
            throw new IllegalArgumentException("User nahi mila.");
        }
        UserAccount user = opt.get();
        user.setApprovedByAdmin(approved);
        user.setUpdatedAt(Instant.now());
        UserAccount saved = repository.save(user);
        return sanitizeUser(saved);
    }

    public void deleteUserById(String userId) {
        repository.deleteById(userId);
    }

    public Map<String, Object> requestPasswordReset(Map<String, Object> req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("employeeId"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );

        if (identifier.isEmpty()) {
            throw new IllegalArgumentException("OTP ke liye Registration/Employee ID, Mobile Number, ya Email enter karein.");
        }

        Optional<UserAccount> userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("No account found for this identifier.");
        }
        UserAccount user = userOpt.get();

        String otp = String.format("%06d", random.nextInt(1_000_000));
        user.setResetOtp(otp);
        user.setResetOtpExpiry(Instant.now().plus(15, ChronoUnit.MINUTES));
        user.setUpdatedAt(Instant.now());
        repository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Reset OTP generated (valid for 15 minutes).");
        response.put("registrationNumber", user.getRegistrationNumber());
        response.put("employeeId", user.getEmployeeId());
        response.put("mobileNumber", user.getMobileNumber());
        response.put("resetOtp", otp);
        return response;
    }

    public Map<String, Object> resetPassword(Map<String, Object> req) {
        String identifier = firstNonEmpty(
                cleanText(str(req.get("identifier"))),
                cleanText(str(req.get("registrationNumber"))),
                cleanText(str(req.get("employeeId"))),
                cleanText(str(req.get("mobileNumber"))),
                cleanText(str(req.get("email")))
        );
        String otp = cleanText(str(req.get("otp")));
        String newPassword = str(req.get("newPassword"));

        if (identifier.isEmpty() || otp.isEmpty() || newPassword.length() < 6) {
            throw new IllegalArgumentException("Identifier, 6-digit OTP, and at least 6-character New Password are required.");
        }

        Optional<UserAccount> userOpt = findByIdentifier(identifier);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("Account not found.");
        }
        UserAccount user = userOpt.get();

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

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Password reset successful. You can now log in.");
        return response;
    }

    private Optional<UserAccount> findByIdentifier(String rawIdentifier) {
        String trimmed = rawIdentifier.trim();
        if (trimmed.isEmpty()) {
            return Optional.empty();
        }

        if (trimmed.contains("@")) {
            Optional<UserAccount> byEmail = repository.findByEmailIgnoreCase(trimmed.toLowerCase());
            if (byEmail.isPresent()) {
                return byEmail;
            }
        }

        String digits = cleanMobile(trimmed);
        if (digits.length() == 10) {
            Optional<UserAccount> byMobile = repository.findByMobileNumber(digits);
            if (byMobile.isPresent()) {
                return byMobile;
            }
        }

        String upper = trimmed.toUpperCase();
        Optional<UserAccount> byReg = repository.findByRegistrationNumber(upper);
        if (byReg.isPresent()) {
            return byReg;
        }

        return repository.findByEmployeeId(upper);
    }

    private List<String> extractSubjects(Object rawSubjects) {
        Set<String> unique = new LinkedHashSet<>();
        if (rawSubjects instanceof List<?> list) {
            for (Object item : list) {
                String cleaned = cleanText(str(item));
                if (!cleaned.isEmpty()) {
                    unique.add(cleaned);
                }
            }
        } else if (rawSubjects != null) {
            for (String part : rawSubjects.toString().split(",")) {
                String cleaned = cleanText(part);
                if (!cleaned.isEmpty()) {
                    unique.add(cleaned);
                }
            }
        }
        return new ArrayList<>(unique);
    }

    private Map<String, Object> sanitizeUser(UserAccount user) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", user.getId());
        map.put("registrationNumber", user.getRegistrationNumber());
        map.put("employeeId", user.getEmployeeId());
        map.put("mobileNumber", user.getMobileNumber());
        map.put("fullName", user.getFullName());
        map.put("email", user.getEmail());
        map.put("className", firstNonEmpty(user.getClassName(), user.getClassOrDepartment()));
        map.put("classOrDepartment", firstNonEmpty(user.getClassOrDepartment(), user.getClassName()));
        map.put("role", user.getRole() != null ? user.getRole().name() : "STUDENT");
        map.put("approvedByAdmin", user.isApprovedByAdmin());

        map.put("dateOfBirth", user.getDateOfBirth());
        map.put("admissionDate", user.getAdmissionDate());
        map.put("parentMobileNumber", user.getParentMobileNumber());
        map.put("bloodGroup", user.getBloodGroup());

        map.put("subjects", user.getSubjects() != null ? user.getSubjects() : List.of());
        map.put("dateOfJoining", user.getDateOfJoining());
        map.put("teacherMessage", user.getTeacherMessage());
        map.put("interests", user.getInterests());
        map.put("achievements", user.getAchievements());

        map.put("sonMobileNumber", user.getSonMobileNumber());
        map.put("occupation", user.getOccupation());

        map.put("staffCategory", user.getStaffCategory());
        map.put("workDetails", user.getWorkDetails());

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