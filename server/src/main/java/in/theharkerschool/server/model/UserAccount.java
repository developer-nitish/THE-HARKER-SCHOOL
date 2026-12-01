package in.theharkerschool.server.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.List;

@Document(collection = "users")
public class UserAccount {

    @Id
    private String id;

    @Indexed(unique = true, sparse = true)
    private String registrationNumber;

    @Indexed(unique = true, sparse = true)
    private String employeeId;

    @Indexed(unique = true)
    private String mobileNumber;

    private String fullName;
    private String email;
    private String classOrDepartment;
    private String className;
    private UserRole role;
    private boolean approvedByAdmin;
    private String passwordHash;

    // Student fields
    private String dateOfBirth;
    private String admissionDate;
    private String parentMobileNumber;
    private String bloodGroup;

    // Teacher fields
    private List<String> subjects;
    private String dateOfJoining;
    private String teacherMessage;
    private String interests;
    private String achievements;

    // Parent fields
    private String sonMobileNumber;
    private String occupation;

    // Staff fields
    private String staffCategory;
    private String workDetails;

    // OTP & Audit
    private String resetOtp;
    private Instant resetOtpExpiry;
    private Instant createdAt;
    private Instant updatedAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getRegistrationNumber() { return registrationNumber; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getClassOrDepartment() { return classOrDepartment; }
    public void setClassOrDepartment(String classOrDepartment) { this.classOrDepartment = classOrDepartment; }

    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }

    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }

    public boolean isApprovedByAdmin() { return approvedByAdmin; }
    public void setApprovedByAdmin(boolean approvedByAdmin) { this.approvedByAdmin = approvedByAdmin; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public String getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public String getAdmissionDate() { return admissionDate; }
    public void setAdmissionDate(String admissionDate) { this.admissionDate = admissionDate; }

    public String getParentMobileNumber() { return parentMobileNumber; }
    public void setParentMobileNumber(String parentMobileNumber) { this.parentMobileNumber = parentMobileNumber; }

    public String getBloodGroup() { return bloodGroup; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }

    public List<String> getSubjects() { return subjects; }
    public void setSubjects(List<String> subjects) { this.subjects = subjects; }

    public String getDateOfJoining() { return dateOfJoining; }
    public void setDateOfJoining(String dateOfJoining) { this.dateOfJoining = dateOfJoining; }

    public String getTeacherMessage() { return teacherMessage; }
    public void setTeacherMessage(String teacherMessage) { this.teacherMessage = teacherMessage; }

    public String getInterests() { return interests; }
    public void setInterests(String interests) { this.interests = interests; }

    public String getAchievements() { return achievements; }
    public void setAchievements(String achievements) { this.achievements = achievements; }

    public String getSonMobileNumber() { return sonMobileNumber; }
    public void setSonMobileNumber(String sonMobileNumber) { this.sonMobileNumber = sonMobileNumber; }

    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }

    public String getStaffCategory() { return staffCategory; }
    public void setStaffCategory(String staffCategory) { this.staffCategory = staffCategory; }

    public String getWorkDetails() { return workDetails; }
    public void setWorkDetails(String workDetails) { this.workDetails = workDetails; }

    public String getResetOtp() { return resetOtp; }
    public void setResetOtp(String resetOtp) { this.resetOtp = resetOtp; }

    public Instant getResetOtpExpiry() { return resetOtpExpiry; }
    public void setResetOtpExpiry(Instant resetOtpExpiry) { this.resetOtpExpiry = resetOtpExpiry; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}