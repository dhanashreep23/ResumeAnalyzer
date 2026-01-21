package com.resume.service;

import java.util.List;

import com.resume.dto.AdminResponse;
import com.resume.dto.ApiResponse;
import com.resume.dto.RegisterRequest;
import com.resume.dto.UserResponse;

public interface UserService {

	ApiResponse registerUser(RegisterRequest dto);

	//LoginResponse validateUser(LoginRequest dto);

	List<UserResponse> getAllUser();

	AdminResponse getUserById(Long id);

}
