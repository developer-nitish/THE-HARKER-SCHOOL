package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.StudentResult;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface StudentResultRepository extends MongoRepository<StudentResult, String> {
    List<StudentResult> findAllByOrderByPublishedAtDesc();
    List<StudentResult> findByRegistrationNumberIgnoreCaseOrderByPublishedAtDesc(String registrationNumber);
}
