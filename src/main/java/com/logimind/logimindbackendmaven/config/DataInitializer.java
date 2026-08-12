package com.logimind.logimindbackendmaven.config;

import com.logimind.logimindbackendmaven.entity.Role;
import com.logimind.logimindbackendmaven.entity.User;
import com.logimind.logimindbackendmaven.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@logimind.ai")
                    .password(passwordEncoder.encode("admin123"))
                    .firstName("System")
                    .lastName("Admin")
                    .phoneNumber("+1234567890")
                    .role(Role.ADMIN)
                    .enabled(true)
                    .build();
            userRepository.save(admin);
            log.info("Default ADMIN user created: admin / admin123");
        }

        if (!userRepository.existsByUsername("manager")) {
            User manager = User.builder()
                    .username("manager")
                    .email("manager@logimind.ai")
                    .password(passwordEncoder.encode("manager123"))
                    .firstName("Fleet")
                    .lastName("Manager")
                    .phoneNumber("+1987654321")
                    .role(Role.MANAGER)
                    .enabled(true)
                    .build();
            userRepository.save(manager);
            log.info("Default MANAGER user created: manager / manager123");
        }
    }
}
