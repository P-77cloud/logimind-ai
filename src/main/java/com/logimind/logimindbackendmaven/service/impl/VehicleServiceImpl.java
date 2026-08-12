package com.logimind.logimindbackendmaven.service.impl;

import com.logimind.logimindbackendmaven.dto.request.VehicleRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.VehicleResponseDTO;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import com.logimind.logimindbackendmaven.exception.DuplicateResourceException;
import com.logimind.logimindbackendmaven.exception.ResourceNotFoundException;
import com.logimind.logimindbackendmaven.mapper.VehicleMapper;
import com.logimind.logimindbackendmaven.repository.VehicleRepository;
import com.logimind.logimindbackendmaven.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class VehicleServiceImpl implements VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VehicleMapper vehicleMapper;

    @Override
    @Transactional
    public VehicleResponseDTO createVehicle(VehicleRequestDTO dto) {
        if (vehicleRepository.existsByLicensePlate(dto.getLicensePlate())) {
            throw new DuplicateResourceException("Vehicle", "licensePlate", dto.getLicensePlate());
        }

        if (StringUtils.hasText(dto.getVin()) && vehicleRepository.existsByVin(dto.getVin())) {
            throw new DuplicateResourceException("Vehicle", "vin", dto.getVin());
        }

        Vehicle vehicle = vehicleMapper.toEntity(dto);
        Vehicle savedVehicle = vehicleRepository.save(vehicle);
        return vehicleMapper.toDto(savedVehicle);
    }

    @Override
    @Transactional(readOnly = true)
    public VehicleResponseDTO getVehicleById(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));
        return vehicleMapper.toDto(vehicle);
    }

    @Override
    @Transactional(readOnly = true)
    public VehicleResponseDTO getVehicleByLicensePlate(String licensePlate) {
        Vehicle vehicle = vehicleRepository.findByLicensePlate(licensePlate)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "licensePlate", licensePlate));
        return vehicleMapper.toDto(vehicle);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VehicleResponseDTO> getAllVehicles(Pageable pageable) {
        return vehicleRepository.findAll(pageable).map(vehicleMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VehicleResponseDTO> getVehiclesByStatus(VehicleStatus status, Pageable pageable) {
        return vehicleRepository.findByStatus(status, pageable).map(vehicleMapper::toDto);
    }

    @Override
    @Transactional
    public VehicleResponseDTO updateVehicle(Long id, VehicleRequestDTO dto) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));

        if (!vehicle.getLicensePlate().equalsIgnoreCase(dto.getLicensePlate())
                && vehicleRepository.existsByLicensePlate(dto.getLicensePlate())) {
            throw new DuplicateResourceException("Vehicle", "licensePlate", dto.getLicensePlate());
        }

        if (StringUtils.hasText(dto.getVin())
                && (vehicle.getVin() == null || !vehicle.getVin().equalsIgnoreCase(dto.getVin()))
                && vehicleRepository.existsByVin(dto.getVin())) {
            throw new DuplicateResourceException("Vehicle", "vin", dto.getVin());
        }

        vehicleMapper.updateEntity(vehicle, dto);
        Vehicle updatedVehicle = vehicleRepository.save(vehicle);
        return vehicleMapper.toDto(updatedVehicle);
    }

    @Override
    @Transactional
    public void deleteVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));
        vehicleRepository.delete(vehicle);
    }
}
