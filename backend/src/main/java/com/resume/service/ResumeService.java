package com.resume.service;

import java.io.IOException;

import org.springframework.web.multipart.MultipartFile;

public interface ResumeService {

	int uploadResume(MultipartFile file, Long id)throws IOException;

}
