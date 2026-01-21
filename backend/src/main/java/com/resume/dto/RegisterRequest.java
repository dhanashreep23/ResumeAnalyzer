package com.resume.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {
	@NotBlank(message = "name is required")
    private String name;
	
	@NotBlank(message = "Email is required")
	@Email
    private String email;
    private String password;
}
