package com.logimind.logimindbackendmaven.controller;

import com.logimind.logimindbackendmaven.dto.request.DriverRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.ApiResponse;
import com.logimind.logimindbackendmaven.dto.response.DriverResponseDTO;
import com.logimind.logimindbackendmaven.entity.DriverStatus;
import com.logimind.logimindbackendmaven.service.DriverService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/drivers")
@RequiredArgsConstructor
@Tag(name = "Drivers", description = "Fleet Driver Management Endpoints")
public class DriverController {

    private final DriverService driverService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Create a driver record")
    public ResponseEntity<ApiResponse<DriverResponseDTO>> createDriver(@Valid @RequestBody DriverRequestDTO dto) {
        DriverResponseDTO driver = driverService.createDriver(dto);
        return new ResponseEntity<>(ApiResponse.success("Driver created successfully", driver), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get driver by ID")
    public ResponseEntity<ApiResponse<DriverResponseDTO>> getDriverById(@PathVariable Long id) {
        DriverResponseDTO driver = driverService.getDriverById(id);
        return ResponseEntity.ok(ApiResponse.success("Driver retrieved successfully", driver));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get all drivers with pagination")
    public ResponseEntity<ApiResponse<Page<DriverResponseDTO>>> getAllDrivers(
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<DriverResponseDTO> drivers = driverService.getAllDrivers(pageable);
        return ResponseEntity.ok(ApiResponse.success("Drivers retrieved successfully", drivers));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get drivers filtered by status")
    public ResponseEntity<ApiResponse<Page<DriverResponseDTO>>> getDriversByStatus(
            @PathVariable DriverStatus status,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<DriverResponseDTO> drivers = driverService.getDriversByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Drivers retrieved by status successfully", drivers));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update driver information")
    public ResponseEntity<ApiResponse<DriverResponseDTO>> updateDriver(
            @PathVariable Long id,
            @Valid @RequestBody DriverRequestDTO dto
    ) {
        DriverResponseDTO updatedDriver = driverService.updateDriver(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Driver updated successfully", updatedDriver));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete driver (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteDriver(@PathVariable Long id) {
        driverService.deleteDriver(id);
        return ResponseEntity.ok(ApiResponse.success("Driver deleted successfully"));
    }
}
