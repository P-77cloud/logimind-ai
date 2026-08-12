package com.logimind.logimindbackendmaven.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "LogiMind AI – Smart Fleet Intelligence Platform API",
                version = "1.0.0",
                description = "RESTful APIs for managing users, drivers, vehicles, trips, fuel records, and maintenance in LogiMind AI Platform.",
                contact = @Contact(
                        name = "LogiMind Engineering Team",
                        email = "support@logimind.ai"
                )
        ),
        security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT",
        description = "Enter JWT Bearer token"
)
public class OpenAPIConfig {
}
