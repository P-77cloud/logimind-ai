package com.logimind.logimindbackendmaven.dto.request;

import com.logimind.logimindbackendmaven.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserRequestDTO {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
    private String username;

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;

    private String password; // Optional on update

    private String firstName;

    private String lastName;

    private String phoneNumber;

    @NotNull(message = "Role is required")
    private Role role;

    @Builder.Default
    private Boolean enabled = true;
}
