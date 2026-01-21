package com.resume.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.resume.repository.SkillRepository;
import com.resume.service.SkillService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/skill")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SkillController {
	private final SkillService skillService;
	
	@GetMapping
	public ResponseEntity<?> getSkills(){
		return ResponseEntity.ok(skillService.getAllSkills());
	} 
	
	@GetMapping("/{id}")
	public ResponseEntity<?> getSkillById(@PathVariable Long id){
		return ResponseEntity.ok(skillService.getSkillById(id));
	} 
	
	@PostMapping
	public ResponseEntity<?> setSkills(@RequestBody String name){
		return ResponseEntity.ok(skillService.addSkill(name));
	} 
	
	@PutMapping("/{id}")
	public ResponseEntity<?> updateSkills(@PathVariable Long id, @RequestBody String name){
		return ResponseEntity.ok(skillService.updateSkill(id, name));
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<?> deleteSkill(@PathVariable Long id){
		return ResponseEntity.ok(skillService.deleteSkillById(id));
	}
} 
