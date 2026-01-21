package com.resume.service;

import java.util.List;

import com.resume.dto.ApiResponse;
import com.resume.dto.FeedbackRequest;
import com.resume.dto.FeedbackResponse;
import com.resume.entities.Feedback;

public interface FeedbackService {

	List<FeedbackResponse> getAllFeedback();

	ApiResponse submitFeedback(Long id, FeedbackRequest dto);

}
 