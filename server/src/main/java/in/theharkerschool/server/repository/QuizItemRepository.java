package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.QuizItem;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface QuizItemRepository extends MongoRepository<QuizItem, String> {
    List<QuizItem> findAllByOrderByCreatedAtDesc();
}
