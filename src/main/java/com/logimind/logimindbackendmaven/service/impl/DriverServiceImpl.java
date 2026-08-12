package com.logimind.logimindbackendmaven.service.impl;

import com.logimind.logimindbackendmaven.dto.request.DriverRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.DriverResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.DriverStatus;
import com.logimind.logimindbackendmaven.entity.User;
import com.logimind.logimindbackendmaven.exception.DuplicateResourceException;
import com.logimind.logimindbackendmaven.exception.ResourceNotFoundException;
import com.logimind.logimindbackendmaven.mapper.DriverMapper;
import com.logimind.logimindbackendmaven.repository.DriverRepository;
import com.logimind.logimindbackendmaven.repository.UserRepository;
import com.logimind.logimindbackendmaven.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;
    private final UserRepository userRepository;
    private final DriverMapper driverMapper;

    @Override
    @Transactional
    public DriverResponseDTO createDriver(DriverRequestDTO dto) {
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", dto.getUserId()));

        if (driverRepository.existsByUserId(dto.getUserId())) {
            throw new DuplicateResourceException("Driver", "userId", dto.getUserId());
        }

        if (driverRepository.existsByLicenseNumber(dto.getLicenseNumber())) {
            throw new DuplicateResourceException("Driver", "licenseNumber", dto.getLicenseNumber());
        }

        Driver driver = driverMapper.toEntity(dto, user);
        Driver savedDriver = driverRepository.save(driver);
        return driverMapper.toDto(savedDriver);
    }

    @Override
    @Transactional(readOnly = true)
    public DriverResponseDTO getDriverById(Long id) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", id));
        return driverMapper.toDto(driver);
    }

    @Override
    @Transactional(readOnly = true)
    public DriverResponseDTO getDriverByUserId(Long userId) {
        Driver driver = driverRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Driver", "userId", userId));
        return driverMapper.toDto(driver);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<DriverResponseDTO> getAllDrivers(Pageable pageable) {
        return driverRepository.findAll(pageable).map(driverMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<DriverResponseDTO> getDriversByStatus(DriverStatus status, Pageable pageable) {
        return driverRepository.findByStatus(status, pageable).map(driverMapper::toDto);
    }

    @Override
    @Transactional
    public DriverResponseDTO updateDriver(Long id, DriverRequestDTO dto) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", id));

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", dto.getUserId()));

        if (!driver.getLicenseNumber().equalsIgnoreCase(dto.getLicenseNumber())
                && driverRepository.existsByLicenseNumber(dto.getLicenseNumber())) {
            throw new DuplicateResourceException("Driver", "licenseNumber", dto.getLicenseNumber());
        }

        driverMapper.updateEntity(driver, dto, user);
        Driver updatedDriver = driverRepository.save(driver);
        return driverMapper.toDto(updatedDriver);
    }

    @Override
    @Transactional
    public void deleteDriver(Long id) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", id));
        driverRepository.delete(driver);
    }
}
