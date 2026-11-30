package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.AssignmentItem;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface AssignmentItemRepository extends MongoRepository<AssignmentItem, String> {
    List<AssignmentItem> findAllByOrderByCreatedAtDesc();
}
