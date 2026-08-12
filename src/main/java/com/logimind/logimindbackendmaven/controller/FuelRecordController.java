package com.logimind.logimindbackendmaven.controller;

import com.logimind.logimindbackendmaven.dto.request.FuelRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.ApiResponse;
import com.logimind.logimindbackendmaven.dto.response.FuelRecordResponseDTO;
import com.logimind.logimindbackendmaven.service.FuelRecordService;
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
@RequestMapping("/api/v1/fuel-records")
@RequiredArgsConstructor
@Tag(name = "Fuel Records", description = "Fuel Consumption & Expense Endpoints")
public class FuelRecordController {

    private final FuelRecordService fuelRecordService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Log fuel refueling record")
    public ResponseEntity<ApiResponse<FuelRecordResponseDTO>> createFuelRecord(@Valid @RequestBody FuelRecordRequestDTO dto) {
        FuelRecordResponseDTO record = fuelRecordService.createFuelRecord(dto);
        return new ResponseEntity<>(ApiResponse.success("Fuel record logged successfully", record), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get fuel record by ID")
    public ResponseEntity<ApiResponse<FuelRecordResponseDTO>> getFuelRecordById(@PathVariable Long id) {
        FuelRecordResponseDTO record = fuelRecordService.getFuelRecordById(id);
        return ResponseEntity.ok(ApiResponse.success("Fuel record retrieved successfully", record));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get all fuel records with pagination")
    public ResponseEntity<ApiResponse<Page<FuelRecordResponseDTO>>> getAllFuelRecords(
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<FuelRecordResponseDTO> records = fuelRecordService.getAllFuelRecords(pageable);
        return ResponseEntity.ok(ApiResponse.success("Fuel records retrieved successfully", records));
    }

    @GetMapping("/vehicle/{vehicleId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get fuel records for a specific vehicle")
    public ResponseEntity<ApiResponse<Page<FuelRecordResponseDTO>>> getFuelRecordsByVehicleId(
            @PathVariable Long vehicleId,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<FuelRecordResponseDTO> records = fuelRecordService.getFuelRecordsByVehicleId(vehicleId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Vehicle fuel records retrieved successfully", records));
    }

    @GetMapping("/driver/{driverId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get fuel records submitted by a specific driver")
    public ResponseEntity<ApiResponse<Page<FuelRecordResponseDTO>>> getFuelRecordsByDriverId(
            @PathVariable Long driverId,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<FuelRecordResponseDTO> records = fuelRecordService.getFuelRecordsByDriverId(driverId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Driver fuel records retrieved successfully", records));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update fuel record details")
    public ResponseEntity<ApiResponse<FuelRecordResponseDTO>> updateFuelRecord(
            @PathVariable Long id,
            @Valid @RequestBody FuelRecordRequestDTO dto
    ) {
        FuelRecordResponseDTO updatedRecord = fuelRecordService.updateFuelRecord(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Fuel record updated successfully", updatedRecord));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete fuel record (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteFuelRecord(@PathVariable Long id) {
        fuelRecordService.deleteFuelRecord(id);
        return ResponseEntity.ok(ApiResponse.success("Fuel record deleted successfully"));
    }
}
