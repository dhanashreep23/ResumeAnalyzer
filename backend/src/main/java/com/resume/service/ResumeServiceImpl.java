package com.resume.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.resume.custum_exception.ApiException;
import com.resume.entities.Resume;
import com.resume.entities.Skill;
import com.resume.entities.UserEntity;
import com.resume.repository.ResumeRepository;
import com.resume.repository.SkillRepository;
import com.resume.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ResumeServiceImpl implements ResumeService {

	private final ResumeRepository resumeRepository;
	private final SkillRepository skillRepository;
	private final UserRepository userRepository;
	
	private final String uploadDir = "uploads/";
	@Override
	public int uploadResume(MultipartFile file, Long id) throws IOException {
		UserEntity user = userRepository.findById(id).orElseThrow(()->new ApiException("User not found"));
		
		String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
		Path filePath = Paths.get(uploadDir + fileName);
		
		Files.createDirectories(filePath.getParent());
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        int score = analyzeResume(filePath.toFile());
        Resume resume = new Resume();
        resume.setFilePath(filePath.toString());
        resume.setScore(score);
        resume.setUser(user);
        resumeRepository.save(resume);
		return score;
	}
	
	private int analyzeResume(File file) throws IOException {
		PDDocument doc = PDDocument.load(file);
		PDFTextStripper stripper = new PDFTextStripper();
        String text = stripper.getText(doc).toLowerCase();
        doc.close();
        
        List<Skill> skills = skillRepository.findAll();
        if (skills.isEmpty()) return 0;

        int score = 0;
        for (Skill skill : skills) {
            if (text.contains(skill.getName().toLowerCase())) {
                score += 10;
            }
        }

        return (score * 100) / (skills.size() * 10);

		
	}

}
