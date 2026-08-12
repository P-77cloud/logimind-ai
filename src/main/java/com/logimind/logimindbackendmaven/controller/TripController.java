package com.logimind.logimindbackendmaven.controller;

import com.logimind.logimindbackendmaven.dto.request.TripRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.ApiResponse;
import com.logimind.logimindbackendmaven.dto.response.TripResponseDTO;
import com.logimind.logimindbackendmaven.entity.TripStatus;
import com.logimind.logimindbackendmaven.service.TripService;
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
@RequestMapping("/api/v1/trips")
@RequiredArgsConstructor
@Tag(name = "Trips", description = "Fleet Trip Operations & Dispatch Endpoints")
public class TripController {

    private final TripService tripService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Schedule/create a new trip")
    public ResponseEntity<ApiResponse<TripResponseDTO>> createTrip(@Valid @RequestBody TripRequestDTO dto) {
        TripResponseDTO trip = tripService.createTrip(dto);
        return new ResponseEntity<>(ApiResponse.success("Trip created successfully", trip), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get trip details by ID")
    public ResponseEntity<ApiResponse<TripResponseDTO>> getTripById(@PathVariable Long id) {
        TripResponseDTO trip = tripService.getTripById(id);
        return ResponseEntity.ok(ApiResponse.success("Trip retrieved successfully", trip));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get all trips with pagination")
    public ResponseEntity<ApiResponse<Page<TripResponseDTO>>> getAllTrips(
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<TripResponseDTO> trips = tripService.getAllTrips(pageable);
        return ResponseEntity.ok(ApiResponse.success("Trips retrieved successfully", trips));
    }

    @GetMapping("/driver/{driverId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get trips assigned to a driver")
    public ResponseEntity<ApiResponse<Page<TripResponseDTO>>> getTripsByDriverId(
            @PathVariable Long driverId,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<TripResponseDTO> trips = tripService.getTripsByDriverId(driverId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Driver trips retrieved successfully", trips));
    }

    @GetMapping("/vehicle/{vehicleId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Get trips assigned to a vehicle")
    public ResponseEntity<ApiResponse<Page<TripResponseDTO>>> getTripsByVehicleId(
            @PathVariable Long vehicleId,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<TripResponseDTO> trips = tripService.getTripsByVehicleId(vehicleId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Vehicle trips retrieved successfully", trips));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Get trips by status")
    public ResponseEntity<ApiResponse<Page<TripResponseDTO>>> getTripsByStatus(
            @PathVariable TripStatus status,
            @PageableDefault(size = 10, sort = "id") Pageable pageable
    ) {
        Page<TripResponseDTO> trips = tripService.getTripsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Trips retrieved by status successfully", trips));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update trip details")
    public ResponseEntity<ApiResponse<TripResponseDTO>> updateTrip(
            @PathVariable Long id,
            @Valid @RequestBody TripRequestDTO dto
    ) {
        TripResponseDTO updatedTrip = tripService.updateTrip(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Trip updated successfully", updatedTrip));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DRIVER')")
    @Operation(summary = "Update trip status (e.g., IN_PROGRESS, COMPLETED)")
    public ResponseEntity<ApiResponse<TripResponseDTO>> updateTripStatus(
            @PathVariable Long id,
            @RequestParam TripStatus status
    ) {
        TripResponseDTO updatedTrip = tripService.updateTripStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Trip status updated successfully", updatedTrip));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete trip (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteTrip(@PathVariable Long id) {
        tripService.deleteTrip(id);
        return ResponseEntity.ok(ApiResponse.success("Trip deleted successfully"));
    }
}
