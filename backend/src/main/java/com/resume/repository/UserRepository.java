package com.resume.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.resume.dto.UserResponse;
import com.resume.entities.Role;
import com.resume.entities.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long>{
	boolean existsByEmail(String email);
	
	
	@Query("""
			SELECT new com.resume.dto.UserResponse(u.name, u.email, CAST(COALESCE(AVG(r.score),0) AS int))
			FROM UserEntity u LEFT JOIN u.resumes r
			WHERE u.role = :role
			GROUP BY u.id, u.name, u.email
			""")
			List<UserResponse> listAllUsersByRole(@Param("role") Role role);


	 Optional<UserEntity> findByEmail(String email); 
}
