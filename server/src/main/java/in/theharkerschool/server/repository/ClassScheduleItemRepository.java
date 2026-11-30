package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.ClassScheduleItem;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ClassScheduleItemRepository extends MongoRepository<ClassScheduleItem, String> {
    List<ClassScheduleItem> findAllByOrderByCreatedAtAsc();
}
