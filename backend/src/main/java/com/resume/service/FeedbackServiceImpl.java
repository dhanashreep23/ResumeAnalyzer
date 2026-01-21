package com.resume.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import com.resume.controller.FeedbackController;
import com.resume.custum_exception.ApiException;
import com.resume.dto.ApiResponse;
import com.resume.dto.FeedbackRequest;
import com.resume.dto.FeedbackResponse;
import com.resume.entities.Feedback;
import com.resume.entities.UserEntity;
import com.resume.repository.FeedbackRepository;
import com.resume.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class FeedbackServiceImpl implements FeedbackService {

	private final FeedbackRepository feedbackRepository;
	private final UserRepository userRepository;
	private final ModelMapper mapper;


	@Override
	public List<FeedbackResponse> getAllFeedback() {
		List<Feedback> feedbacks = feedbackRepository.findAll(); 
		if(feedbacks.isEmpty()) {
			throw new ApiException("Feedback list is empty");
		}
		List<FeedbackResponse> dtos = new ArrayList<>() ;
		for(Feedback f : feedbacks) {
			FeedbackResponse dto = new FeedbackResponse();
			dto.setEmail(f.getUser().getEmail());
			dto.setMessage(f.getMessage());
			dto.setName(f.getUser().getName());
			dtos.add(dto);
		} 
		
		return dtos;
	}

	@Override
	public ApiResponse submitFeedback(Long id, FeedbackRequest dto) {
		UserEntity user = userRepository.findById(id).orElseThrow(()-> new ApiException("user id not found"));
		Feedback entity = new Feedback();
	    entity.setMessage(dto.getMessage());
	    entity.setUser(user);
		feedbackRepository.save(entity);
		return new ApiResponse("Feedback submitted!","Success");
	}
}
