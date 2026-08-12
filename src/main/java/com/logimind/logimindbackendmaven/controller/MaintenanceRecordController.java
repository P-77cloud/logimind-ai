package com.logimind.logimindbackendmaven.controller;

import com.logimind.logimindbackendmaven.dto.request.MaintenanceRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.ApiResponse;
import com.logimind.logimindbackendmaven.dto.response.MaintenanceRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import com.logimind.logimindbackendmaven.service.MaintenanceRecordService;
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
@RequestMapping("/api/v1/maintenance-records")
@RequiredArgsConstructor
@Tag(name = "Maintenance Records", description = "Vehicle Maintenance & Repairs Endpoints")
public class MaintenanceRecordController {

    private final MaintenanceRecordService maintenanceRecordService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Create maintenance service record")
    public ResponseEntity<ApiResponse<MaintenanceRecordResponseDTO>> createMaintenanceRecord(
            @Valid @RequestBody MaintenanceRecordRequestDTO dto
    ) {
        MaintenanceRecordResponseDTO record = maintenanceRecordService.createMaintenanceRecord(dto);
        return new ResponseEntity<>(ApiResponse.success("Maintenance record created successfully", record), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get maintenance record by ID")
    public ResponseEntity<ApiResponse<MaintenanceRecordResponseDTO>> getMaintenanceRecordById(@PathVariable Long id) {
        MaintenanceRecordResponseDTO record = maintenanceRecordService.getMaintenanceRecordById(id);
        return ResponseEntity.ok(ApiResponse.success("Maintenance record retrieved successfully", record));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get all maintenance records with pagination")
    public ResponseEntity<ApiResponse<Page<MaintenanceRecordResponseDTO>>> getAllMaintenanceRecords(
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<MaintenanceRecordResponseDTO> records = maintenanceRecordService.getAllMaintenanceRecords(pageable);
        return ResponseEntity.ok(ApiResponse.success("Maintenance records retrieved successfully", records));
    }

    @GetMapping("/vehicle/{vehicleId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get maintenance records for a vehicle")
    public ResponseEntity<ApiResponse<Page<MaintenanceRecordResponseDTO>>> getMaintenanceRecordsByVehicleId(
            @PathVariable Long vehicleId,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<MaintenanceRecordResponseDTO> records = maintenanceRecordService.getMaintenanceRecordsByVehicleId(vehicleId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Vehicle maintenance records retrieved successfully", records));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get maintenance records by status")
    public ResponseEntity<ApiResponse<Page<MaintenanceRecordResponseDTO>>> getMaintenanceRecordsByStatus(
            @PathVariable MaintenanceStatus status,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<MaintenanceRecordResponseDTO> records = maintenanceRecordService.getMaintenanceRecordsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Maintenance records retrieved by status successfully", records));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update maintenance record details")
    public ResponseEntity<ApiResponse<MaintenanceRecordResponseDTO>> updateMaintenanceRecord(
            @PathVariable Long id,
            @Valid @RequestBody MaintenanceRecordRequestDTO dto
    ) {
        MaintenanceRecordResponseDTO updatedRecord = maintenanceRecordService.updateMaintenanceRecord(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Maintenance record updated successfully", updatedRecord));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete maintenance record (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteMaintenanceRecord(@PathVariable Long id) {
        maintenanceRecordService.deleteMaintenanceRecord(id);
        return ResponseEntity.ok(ApiResponse.success("Maintenance record deleted successfully"));
    }
}
