package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.UserAccount;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UserAccountRepository extends MongoRepository<UserAccount, String> {
    boolean existsByRegistrationNumber(String registrationNumber);
    boolean existsByEmployeeId(String employeeId);
    boolean existsByMobileNumber(String mobileNumber);

    Optional<UserAccount> findByRegistrationNumber(String registrationNumber);
    Optional<UserAccount> findByEmployeeId(String employeeId);
    Optional<UserAccount> findByMobileNumber(String mobileNumber);
    Optional<UserAccount> findByEmailIgnoreCase(String email);
}