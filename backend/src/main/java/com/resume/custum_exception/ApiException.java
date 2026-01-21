package com.resume.custum_exception;

public class ApiException extends RuntimeException {
	public ApiException(String msg) {
		super(msg);
	}
}
