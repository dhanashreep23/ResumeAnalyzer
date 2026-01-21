package com.resume.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.resume.custum_exception.ApiException;
import com.resume.dto.ApiResponse;
import com.resume.entities.Skill;
import com.resume.repository.SkillRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SkillServiceImpl implements SkillService {
	private final SkillRepository skillRepository;

	@Override
	public List<Skill> getAllSkills() {
		List<Skill> skills = new ArrayList<>();
		skills = skillRepository.findAll();
		if(skills.isEmpty()) {
			throw new ApiException("Skill list is empty");
		}
		return skills;
	}

	@Override
	public ApiResponse addSkill(String name) {
		if(skillRepository.existsByNameIgnoreCase(name)) {
			throw new ApiException("Skill already exist");
		} 
		Skill skill =new Skill();
		skill.setName(name);
		skillRepository.save(skill);
		return new ApiResponse("Skill added successfuly", "Success");
	}

	@Override
	public ApiResponse updateSkill(Long id, String name) {
		Skill skill = skillRepository.findById(id).orElseThrow(()-> new ApiException("Skill doesnt exists"));
		skill.setName(name);
		skillRepository.save(skill);
		return new ApiResponse("Skill updated Successfuly", "Success");
	}

	@Override
	public ApiResponse deleteSkillById(Long id) {
		skillRepository.deleteById(id);
		return new ApiResponse("Skill deleted successfuly", "success");
	}

	@Override
	public ApiResponse getSkillById(Long id) {
		Skill skill = skillRepository.findById(id).orElseThrow(()-> new ApiException("Skill not found"));
		return new ApiResponse(skill.getName(), "Success");
	}

}
