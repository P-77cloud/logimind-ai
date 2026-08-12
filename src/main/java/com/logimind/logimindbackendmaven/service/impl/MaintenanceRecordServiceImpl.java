package com.logimind.logimindbackendmaven.service.impl;

import com.logimind.logimindbackendmaven.dto.request.MaintenanceRecordRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.MaintenanceRecordResponseDTO;
import com.logimind.logimindbackendmaven.entity.MaintenanceRecord;
import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import com.logimind.logimindbackendmaven.exception.ResourceNotFoundException;
import com.logimind.logimindbackendmaven.mapper.MaintenanceRecordMapper;
import com.logimind.logimindbackendmaven.repository.MaintenanceRecordRepository;
import com.logimind.logimindbackendmaven.repository.VehicleRepository;
import com.logimind.logimindbackendmaven.service.MaintenanceRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MaintenanceRecordServiceImpl implements MaintenanceRecordService {

    private final MaintenanceRecordRepository maintenanceRecordRepository;
    private final VehicleRepository vehicleRepository;
    private final MaintenanceRecordMapper maintenanceRecordMapper;

    @Override
    @Transactional
    public MaintenanceRecordResponseDTO createMaintenanceRecord(MaintenanceRecordRequestDTO dto) {
        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));

        MaintenanceRecord record = maintenanceRecordMapper.toEntity(dto, vehicle);
        MaintenanceRecord savedRecord = maintenanceRecordRepository.save(record);
        return maintenanceRecordMapper.toDto(savedRecord);
    }

    @Override
    @Transactional(readOnly = true)
    public MaintenanceRecordResponseDTO getMaintenanceRecordById(Long id) {
        MaintenanceRecord record = maintenanceRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MaintenanceRecord", "id", id));
        return maintenanceRecordMapper.toDto(record);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MaintenanceRecordResponseDTO> getAllMaintenanceRecords(Pageable pageable) {
        return maintenanceRecordRepository.findAll(pageable).map(maintenanceRecordMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MaintenanceRecordResponseDTO> getMaintenanceRecordsByVehicleId(Long vehicleId, Pageable pageable) {
        return maintenanceRecordRepository.findByVehicleId(vehicleId, pageable).map(maintenanceRecordMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MaintenanceRecordResponseDTO> getMaintenanceRecordsByStatus(MaintenanceStatus status, Pageable pageable) {
        return maintenanceRecordRepository.findByStatus(status, pageable).map(maintenanceRecordMapper::toDto);
    }

    @Override
    @Transactional
    public MaintenanceRecordResponseDTO updateMaintenanceRecord(Long id, MaintenanceRecordRequestDTO dto) {
        MaintenanceRecord record = maintenanceRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MaintenanceRecord", "id", id));

        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));

        maintenanceRecordMapper.updateEntity(record, dto, vehicle);
        MaintenanceRecord updatedRecord = maintenanceRecordRepository.save(record);
        return maintenanceRecordMapper.toDto(updatedRecord);
    }

    @Override
    @Transactional
    public void deleteMaintenanceRecord(Long id) {
        MaintenanceRecord record = maintenanceRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MaintenanceRecord", "id", id));
        maintenanceRecordRepository.delete(record);
    }
}
