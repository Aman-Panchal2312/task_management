package com.taskApp.TaskApp.Service;
import com.taskApp.TaskApp.Entity.User;
import com.taskApp.TaskApp.Repo.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository repo;

    public CustomUserDetailsService(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = repo.findByUsername(username)
                        .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .authorities("USER")
                .build();
    }

    /**
     * Helper to get the User entity from Authentication object (used by controllers)
     */
    public User getUserFromAuth(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) return null;

        // principal could be UserDetails
        Object principal = authentication.getPrincipal();
        String username = null;
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else if (principal instanceof String) {
            username = (String) principal;
        }

        if (username == null) return null;
        return repo.findByUsername(username).orElse(null);
    }
}
