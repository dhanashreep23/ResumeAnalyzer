package com.resume.controller;

import java.io.IOException;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.resume.service.ResumeService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/resume")
@RequiredArgsConstructor
@CrossOrigin(origins  = "http://localhost:5173")
public class ResumeController {
	
	private final ResumeService resumeService;
	
	@PostMapping("/{id}")
	public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file, @PathVariable Long id)throws IOException{
	int score = resumeService.uploadResume(file, id);
    return ResponseEntity.ok(Map.of("score", score, "status", "Success"));
	}
}
 