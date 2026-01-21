package com.resume.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.resume.entities.Skill;

public interface SkillRepository extends JpaRepository<Skill, Long>{
	boolean existsByNameIgnoreCase(String name);
}
  