package in.theharkerschool.server.repository;

import in.theharkerschool.server.model.NoticePost;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface NoticePostRepository extends MongoRepository<NoticePost, String> {
    List<NoticePost> findAllByOrderByCreatedAtDesc();
}
