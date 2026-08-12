package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.MaintenanceRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.MaintenanceRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface MaintenanceRecordService {
    MaintenanceRecordResponseDTO createMaintenanceRecord(MaintenanceRecordRequestDTO dto);
    MaintenanceRecordResponseDTO getMaintenanceRecordById(Long id);
    Page<MaintenanceRecordResponseDTO> getAllMaintenanceRecords(Pageable pageable);
    Page<MaintenanceRecordResponseDTO> getMaintenanceRecordsByVehicleId(Long vehicleId, Pageable pageable);
    Page<MaintenanceRecordResponseDTO> getMaintenanceRecordsByStatus(MaintenanceStatus status, Pageable pageable);
    MaintenanceRecordResponseDTO updateMaintenanceRecord(Long id, MaintenanceRecordRequestDTO dto);
    void deleteMaintenanceRecord(Long id);
}
