package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.FuelRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.FuelRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.FuelRecord;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class FuelRecordMapper {

    private final VehicleMapper vehicleMapper;
    private final DriverMapper driverMapper;

    public FuelRecordResponseDTO toDto(FuelRecord record) {
        if (record == null) {
            return null;
        }
        return FuelRecordResponseDTO.builder()
                .id(record.getId())
                .vehicle(vehicleMapper.toDto(record.getVehicle()))
                .driver(driverMapper.toDto(record.getDriver()))
                .refuelDate(record.getRefuelDate())
                .liters(record.getLiters())
                .costPerLiter(record.getCostPerLiter())
                .totalCost(record.getTotalCost())
                .odometerReading(record.getOdometerReading())
                .gasStationLocation(record.getGasStationLocation())
                .createdAt(record.getCreatedAt())
                .updatedAt(record.getUpdatedAt())
                .build();
    }

    public FuelRecord toEntity(FuelRecordRequestDTO dto, Vehicle vehicle, Driver driver) {
        if (dto == null) {
            return null;
        }
        Double total = (dto.getLiters() != null && dto.getCostPerLiter() != null)
                ? dto.getLiters() * dto.getCostPerLiter()
                : 0.0;
        return FuelRecord.builder()
                .vehicle(vehicle)
                .driver(driver)
                .refuelDate(dto.getRefuelDate())
                .liters(dto.getLiters())
                .costPerLiter(dto.getCostPerLiter())
                .totalCost(total)
                .odometerReading(dto.getOdometerReading())
                .gasStationLocation(dto.getGasStationLocation())
                .build();
    }

    public void updateEntity(FuelRecord record, FuelRecordRequestDTO dto, Vehicle vehicle, Driver driver) {
        if (record == null || dto == null) {
            return;
        }
        if (vehicle != null) {
            record.setVehicle(vehicle);
        }
        if (driver != null) {
            record.setDriver(driver);
        }
        record.setRefuelDate(dto.getRefuelDate());
        record.setLiters(dto.getLiters());
        record.setCostPerLiter(dto.getCostPerLiter());
        Double total = (dto.getLiters() != null && dto.getCostPerLiter() != null)
                ? dto.getLiters() * dto.getCostPerLiter()
                : record.getTotalCost();
        record.setTotalCost(total);
        record.setOdometerReading(dto.getOdometerReading());
        record.setGasStationLocation(dto.getGasStationLocation());
    }
}
