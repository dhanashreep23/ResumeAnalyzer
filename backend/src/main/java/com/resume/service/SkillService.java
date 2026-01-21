package com.resume.service;

import java.util.List;

import com.resume.dto.ApiResponse;
import com.resume.entities.Skill;

public interface SkillService {

	List<Skill> getAllSkills();

	ApiResponse addSkill(String name);

	ApiResponse updateSkill(Long id, String name);

	ApiResponse deleteSkillById(Long id);

	ApiResponse getSkillById(Long id);

}
