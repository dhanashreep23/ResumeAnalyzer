package com.resume.security;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.*;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.resume.dto.JwtDTO;

import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.io.IOException;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class CustomJwtFilter extends OncePerRequestFilter {
 
    private final JwtUtils jwtUtil;
  

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

    	String headerValue=request.getHeader("Authorization");

    	if (headerValue != null && headerValue.startsWith("Bearer ")) {

    	    String jwt = headerValue.substring(7);

    	    // 🚨 Prevent empty or invalid tokens from causing exception
    	    if (jwt == null || jwt.trim().isEmpty()) {
    	        log.warn("Empty JWT token received. Skipping authentication.");
    	        filterChain.doFilter(request, response);
    	        return;
    	    }

    	    try {
    	        log.info("JWT found...");
    	        Claims claims = jwtUtil.validateToken(jwt);

    	        Long userId = claims.get("user_id", Long.class);
    	        String role = claims.get("role", String.class);

    	        JwtDTO dto = new JwtDTO(userId, claims.getSubject(), role);

    	        UsernamePasswordAuthenticationToken token =
    	                new UsernamePasswordAuthenticationToken(
    	                        dto,
    	                        null,
    	                        List.of(new SimpleGrantedAuthority(role))
    	                );

    	        SecurityContextHolder.getContext().setAuthentication(token);

    	    } catch (Exception ex) {
    	        log.error("JWT validation failed: {}", ex.getMessage());
    	        // Optionally clear context to avoid partial authentication
    	        SecurityContextHolder.clearContext();
    	    }
    	}

    	filterChain.doFilter(request, response);
    }
}
