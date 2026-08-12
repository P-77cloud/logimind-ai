package com.logimind.logimindbackendmaven.controller;

import com.logimind.logimindbackendmaven.dto.request.VehicleRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.ApiResponse;
import com.logimind.logimindbackendmaven.dto.response.VehicleResponseDTO;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import com.logimind.logimindbackendmaven.service.VehicleService;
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
@RequestMapping("/api/v1/vehicles")
@RequiredArgsConstructor
@Tag(name = "Vehicles", description = "Vehicle Asset Management Endpoints")
public class VehicleController {

    private final VehicleService vehicleService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Create a vehicle asset")
    public ResponseEntity<ApiResponse<VehicleResponseDTO>> createVehicle(@Valid @RequestBody VehicleRequestDTO dto) {
        VehicleResponseDTO vehicle = vehicleService.createVehicle(dto);
        return new ResponseEntity<>(ApiResponse.success("Vehicle created successfully", vehicle), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get vehicle by ID")
    public ResponseEntity<ApiResponse<VehicleResponseDTO>> getVehicleById(@PathVariable Long id) {
        VehicleResponseDTO vehicle = vehicleService.getVehicleById(id);
        return ResponseEntity.ok(ApiResponse.success("Vehicle retrieved successfully", vehicle));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get all vehicles with pagination")
    public ResponseEntity<ApiResponse<Page<VehicleResponseDTO>>> getAllVehicles(
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<VehicleResponseDTO> vehicles = vehicleService.getAllVehicles(pageable);
        return ResponseEntity.ok(ApiResponse.success("Vehicles retrieved successfully", vehicles));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get vehicles by status")
    public ResponseEntity<ApiResponse<Page<VehicleResponseDTO>>> getVehiclesByStatus(
            @PathVariable VehicleStatus status,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<VehicleResponseDTO> vehicles = vehicleService.getVehiclesByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Vehicles retrieved by status successfully", vehicles));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update vehicle specifications and status")
    public ResponseEntity<ApiResponse<VehicleResponseDTO>> updateVehicle(
            @PathVariable Long id,
            @Valid @RequestBody VehicleRequestDTO dto
    ) {
        VehicleResponseDTO updatedVehicle = vehicleService.updateVehicle(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Vehicle updated successfully", updatedVehicle));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete vehicle asset (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteVehicle(@PathVariable Long id) {
        vehicleService.deleteVehicle(id);
        return ResponseEntity.ok(ApiResponse.success("Vehicle deleted successfully"));
    }
}
