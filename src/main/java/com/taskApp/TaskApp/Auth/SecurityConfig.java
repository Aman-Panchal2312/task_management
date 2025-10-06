	package com.taskApp.TaskApp.Auth;
	
	import org.springframework.beans.factory.annotation.Autowired;
	import org.springframework.context.annotation.*;
	import org.springframework.security.authentication.AuthenticationManager;
	import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
	import org.springframework.security.config.annotation.web.builders.HttpSecurity;
	import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
	import org.springframework.security.crypto.password.PasswordEncoder;
	import org.springframework.security.web.SecurityFilterChain;
	
	import com.taskApp.TaskApp.Service.CustomUserDetailsService;
	
	@Configuration
	@EnableMethodSecurity
	public class SecurityConfig {

	    @Autowired
	    JwtUtil jwtUtil;

	    @Autowired
	    CustomUserDetailsService uds;

	    @Bean
	    public PasswordEncoder passwordEncoder() {
	        return new BCryptPasswordEncoder();
	    }

	    @Bean
	    public JwtAuthFilter jwtAuthFilter() {
	        return new JwtAuthFilter(jwtUtil, null, uds);
	    }

	    @Bean
	    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
	        http.csrf().disable()
	            .authorizeHttpRequests(auth -> auth
	                .requestMatchers("/api/auth/**", "/h2-console/**").permitAll()
	                .anyRequest().authenticated()
	            )
	            .addFilterBefore(jwtAuthFilter(), org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class)
	            .headers(headers -> headers.frameOptions(frame -> frame.disable())); // For H2 console

	        return http.build();
	    }
	}

	
