package com.resume.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.resume.dto.ApiResponse;
import com.resume.dto.FeedbackRequest;
import com.resume.service.FeedbackService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/feedback")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

	private final FeedbackService feedbackService;
	
	@GetMapping("/get") 
	public ResponseEntity<?> getAllFeedback(){
		return ResponseEntity.ok(feedbackService.getAllFeedback());
	} 
	
	@PostMapping("/submit/{id}") 
	public ResponseEntity<?> submit(@RequestBody FeedbackRequest dto, @PathVariable Long id){
		return ResponseEntity.status(HttpStatus.CREATED).body(feedbackService.submitFeedback(id, dto));
	} 
	
} 
