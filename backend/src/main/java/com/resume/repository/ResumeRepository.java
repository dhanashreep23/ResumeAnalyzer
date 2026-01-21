package com.resume.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.resume.entities.Resume;

public interface ResumeRepository extends JpaRepository<Resume, Long>{

}
