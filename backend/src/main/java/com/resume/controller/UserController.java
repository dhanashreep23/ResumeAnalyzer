package com.resume.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.resume.dto.ApiResponse;
import com.resume.dto.LoginRequest;
import com.resume.dto.LoginResponse;
import com.resume.dto.RegisterRequest;
import com.resume.entities.UserEntity;
import com.resume.security.JwtUtils;
import com.resume.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
	private  final UserService userService;
	private final AuthenticationManager authenticationManager;
	private final JwtUtils jwtUtil;
	
	@PostMapping("/register")
	public ResponseEntity<?> registerUser(@RequestBody RegisterRequest dto){
		return ResponseEntity.status(HttpStatus.CREATED).body(userService.registerUser(dto));
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> loginUser(@RequestBody LoginRequest dto){

	    UsernamePasswordAuthenticationToken authToken =
	            new UsernamePasswordAuthenticationToken(dto.getEmail(), dto.getPassword());

	    Authentication fullyAuth = authenticationManager.authenticate(authToken);
	    UserEntity user = (UserEntity) fullyAuth.getPrincipal();

	    String jwt = jwtUtil.generateToken(user);

	    return ResponseEntity.ok(new LoginResponse(jwt, user.getId(), user.getRole()));
	}

	@GetMapping
	public ResponseEntity<?> getUser(){
		return ResponseEntity.ok(userService.getAllUser());
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<?> getUserById(@PathVariable Long id){
		return ResponseEntity.ok(userService.getUserById(id));
	}
}
