package com.logimind.logimindbackendmaven.service.impl;

import com.logimind.logimindbackendmaven.dto.request.FuelRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.FuelRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.FuelRecord;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import com.logimind.logimindbackendmaven.exception.ResourceNotFoundException;
import com.logimind.logimindbackendmaven.mapper.FuelRecordMapper;
import com.logimind.logimindbackendmaven.repository.DriverRepository;
import com.logimind.logimindbackendmaven.repository.FuelRecordRepository;
import com.logimind.logimindbackendmaven.repository.VehicleRepository;
import com.logimind.logimindbackendmaven.service.FuelRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class FuelRecordServiceImpl implements FuelRecordService {

    private final FuelRecordRepository fuelRecordRepository;
    private final VehicleRepository vehicleRepository;
    private final DriverRepository driverRepository;
    private final FuelRecordMapper fuelRecordMapper;

    @Override
    @Transactional
    public FuelRecordResponseDTO createFuelRecord(FuelRecordRequestDTO dto) {
        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));

        Driver driver = null;
        if (dto.getDriverId() != null) {
            driver = driverRepository.findById(dto.getDriverId())
                    .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", dto.getDriverId()));
        }

        FuelRecord record = fuelRecordMapper.toEntity(dto, vehicle, driver);
        FuelRecord savedRecord = fuelRecordRepository.save(record);
        return fuelRecordMapper.toDto(savedRecord);
    }

    @Override
    @Transactional(readOnly = true)
    public FuelRecordResponseDTO getFuelRecordById(Long id) {
        FuelRecord record = fuelRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FuelRecord", "id", id));
        return fuelRecordMapper.toDto(record);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FuelRecordResponseDTO> getAllFuelRecords(Pageable pageable) {
        return fuelRecordRepository.findAll(pageable).map(fuelRecordMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FuelRecordResponseDTO> getFuelRecordsByVehicleId(Long vehicleId, Pageable pageable) {
        return fuelRecordRepository.findByVehicleId(vehicleId, pageable).map(fuelRecordMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FuelRecordResponseDTO> getFuelRecordsByDriverId(Long driverId, Pageable pageable) {
        return fuelRecordRepository.findByDriverId(driverId, pageable).map(fuelRecordMapper::toDto);
    }

    @Override
    @Transactional
    public FuelRecordResponseDTO updateFuelRecord(Long id, FuelRecordRequestDTO dto) {
        FuelRecord record = fuelRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FuelRecord", "id", id));

        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));

        Driver driver = null;
        if (dto.getDriverId() != null) {
            driver = driverRepository.findById(dto.getDriverId())
                    .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", dto.getDriverId()));
        }

        fuelRecordMapper.updateEntity(record, dto, vehicle, driver);
        FuelRecord updatedRecord = fuelRecordRepository.save(record);
        return fuelRecordMapper.toDto(updatedRecord);
    }

    @Override
    @Transactional
    public void deleteFuelRecord(Long id) {
        FuelRecord record = fuelRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FuelRecord", "id", id));
        fuelRecordRepository.delete(record);
    }
}
