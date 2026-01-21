package com.resume.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.resume.custum_exception.ApiException;
import com.resume.dto.AdminResponse;
import com.resume.dto.ApiResponse;
import com.resume.dto.LoginRequest;
import com.resume.dto.LoginResponse;
import com.resume.dto.RegisterRequest;
import com.resume.dto.UserResponse;
import com.resume.entities.Role;
import com.resume.entities.UserEntity;
import com.resume.repository.UserRepository;
import com.resume.security.JwtUtils;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final UserRepository userRepository;
	private final ModelMapper mapper;
	private final PasswordEncoder passwordEncoder;
	
	@Override
	public ApiResponse registerUser(RegisterRequest dto) {
		if(userRepository.existsByEmail(dto.getEmail()))
			throw new ApiException("Email already exists!!") ;
		UserEntity entity = mapper.map(dto, UserEntity.class);
		entity.setRole(Role.ROLE_USER);
		entity.setPassword(passwordEncoder.encode(entity.getPassword()));
		UserEntity user = userRepository.save(entity);
		return new ApiResponse("New user created with "+ user.getId() +" user id","Success");
	}

//	@Override
//	public LoginResponse validateUser(LoginRequest dto) {
//	    var user = userRepository.findByEmailAndPassword(dto.getEmail(), dto.getPassword())
//	            .orElseThrow(() -> new ApiException("Invalid email or pasword"));
//
//	    LoginResponse respdto = mapper.map(user, LoginResponse.class);
//	    return respdto;
//	}

	@Override
	public List<UserResponse> getAllUser() {
		List<UserResponse> dto =  userRepository.listAllUsersByRole(Role.ROLE_USER);
		if(dto.isEmpty())
			throw new ApiException("user list is empty");
		return dto;
	}

	@Override
	public AdminResponse getUserById(Long id) {
		UserEntity user = userRepository.findById(id).orElseThrow(()-> new ApiException("User not found"));
		AdminResponse admin = mapper.map(user, AdminResponse.class);
		return admin;
	}

}
