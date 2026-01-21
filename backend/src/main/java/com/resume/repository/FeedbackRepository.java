package com.resume.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.resume.entities.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

}
