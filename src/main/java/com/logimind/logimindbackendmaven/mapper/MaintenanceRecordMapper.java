package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.MaintenanceRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.MaintenanceRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.MaintenanceRecord;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MaintenanceRecordMapper {

    private final VehicleMapper vehicleMapper;

    public MaintenanceRecordResponseDTO toDto(MaintenanceRecord record) {
        if (record == null) {
            return null;
        }
        return MaintenanceRecordResponseDTO.builder()
                .id(record.getId())
                .vehicle(vehicleMapper.toDto(record.getVehicle()))
                .serviceDate(record.getServiceDate())
                .serviceType(record.getServiceType())
                .description(record.getDescription())
                .cost(record.getCost())
                .performedBy(record.getPerformedBy())
                .nextServiceDueDate(record.getNextServiceDueDate())
                .status(record.getStatus())
                .createdAt(record.getCreatedAt())
                .updatedAt(record.getUpdatedAt())
                .build();
    }

    public MaintenanceRecord toEntity(MaintenanceRecordRequestDTO dto, Vehicle vehicle) {
        if (dto == null) {
            return null;
        }
        return MaintenanceRecord.builder()
                .vehicle(vehicle)
                .serviceDate(dto.getServiceDate())
                .serviceType(dto.getServiceType())
                .description(dto.getDescription())
                .cost(dto.getCost())
                .performedBy(dto.getPerformedBy())
                .nextServiceDueDate(dto.getNextServiceDueDate())
                .status(dto.getStatus())
                .build();
    }

    public void updateEntity(MaintenanceRecord record, MaintenanceRecordRequestDTO dto, Vehicle vehicle) {
        if (record == null || dto == null) {
            return;
        }
        if (vehicle != null) {
            record.setVehicle(vehicle);
        }
        record.setServiceDate(dto.getServiceDate());
        record.setServiceType(dto.getServiceType());
        record.setDescription(dto.getDescription());
        record.setCost(dto.getCost());
        record.setPerformedBy(dto.getPerformedBy());
        record.setNextServiceDueDate(dto.getNextServiceDueDate());
        record.setStatus(dto.getStatus());
    }
}
