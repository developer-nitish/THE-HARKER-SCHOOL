package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.ComplaintItem;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ComplaintItemRepository extends MongoRepository<ComplaintItem, String> {
    List<ComplaintItem> findAllByOrderByCreatedAtDesc();
    List<ComplaintItem> findByRegistrationNumberIgnoreCaseOrderByCreatedAtDesc(String registrationNumber);
}
