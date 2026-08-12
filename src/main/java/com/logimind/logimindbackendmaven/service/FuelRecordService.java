package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.FuelRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.FuelRecordResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface FuelRecordService {
    FuelRecordResponseDTO createFuelRecord(FuelRecordRequestDTO dto);
    FuelRecordResponseDTO getFuelRecordById(Long id);
    Page<FuelRecordResponseDTO> getAllFuelRecords(Pageable pageable);
    Page<FuelRecordResponseDTO> getFuelRecordsByVehicleId(Long vehicleId, Pageable pageable);
    Page<FuelRecordResponseDTO> getFuelRecordsByDriverId(Long driverId, Pageable pageable);
    FuelRecordResponseDTO updateFuelRecord(Long id, FuelRecordRequestDTO dto);
    void deleteFuelRecord(Long id);
}
