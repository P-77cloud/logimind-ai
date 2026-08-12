package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.VehicleRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.VehicleResponseDTO;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class VehicleMapper {

    public VehicleResponseDTO toDto(Vehicle vehicle) {
        if (vehicle == null) {
            return null;
        }
        return VehicleResponseDTO.builder()
                .id(vehicle.getId())
                .licensePlate(vehicle.getLicensePlate())
                .make(vehicle.getMake())
                .model(vehicle.getModel())
                .year(vehicle.getYear())
                .vin(vehicle.getVin())
                .fuelType(vehicle.getFuelType())
                .capacityTons(vehicle.getCapacityTons())
                .currentMileage(vehicle.getCurrentMileage())
                .status(vehicle.getStatus())
                .createdAt(vehicle.getCreatedAt())
                .updatedAt(vehicle.getUpdatedAt())
                .build();
    }

    public Vehicle toEntity(VehicleRequestDTO dto) {
        if (dto == null) {
            return null;
        }
        return Vehicle.builder()
                .licensePlate(dto.getLicensePlate())
                .make(dto.getMake())
                .model(dto.getModel())
                .year(dto.getYear())
                .vin(dto.getVin())
                .fuelType(dto.getFuelType())
                .capacityTons(dto.getCapacityTons())
                .currentMileage(dto.getCurrentMileage())
                .status(dto.getStatus())
                .build();
    }

    public void updateEntity(Vehicle vehicle, VehicleRequestDTO dto) {
        if (vehicle == null || dto == null) {
            return;
        }
        vehicle.setLicensePlate(dto.getLicensePlate());
        vehicle.setMake(dto.getMake());
        vehicle.setModel(dto.getModel());
        vehicle.setYear(dto.getYear());
        vehicle.setVin(dto.getVin());
        vehicle.setFuelType(dto.getFuelType());
        vehicle.setCapacityTons(dto.getCapacityTons());
        vehicle.setCurrentMileage(dto.getCurrentMileage());
        vehicle.setStatus(dto.getStatus());
    }
}
