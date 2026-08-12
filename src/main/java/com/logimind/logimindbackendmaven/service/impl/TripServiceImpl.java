package com.logimind.logimindbackendmaven.service.impl;

import com.logimind.logimindbackendmaven.dto.request.TripRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.TripResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.Trip;
import com.logimind.logimindbackendmaven.entity.TripStatus;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import com.logimind.logimindbackendmaven.exception.DuplicateResourceException;
import com.logimind.logimindbackendmaven.exception.ResourceNotFoundException;
import com.logimind.logimindbackendmaven.mapper.TripMapper;
import com.logimind.logimindbackendmaven.repository.DriverRepository;
import com.logimind.logimindbackendmaven.repository.TripRepository;
import com.logimind.logimindbackendmaven.repository.VehicleRepository;
import com.logimind.logimindbackendmaven.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TripServiceImpl implements TripService {

    private final TripRepository tripRepository;
    private final DriverRepository driverRepository;
    private final VehicleRepository vehicleRepository;
    private final TripMapper tripMapper;

    @Override
    @Transactional
    public TripResponseDTO createTrip(TripRequestDTO dto) {
        if (tripRepository.existsByTripNumber(dto.getTripNumber())) {
            throw new DuplicateResourceException("Trip", "tripNumber", dto.getTripNumber());
        }

        Driver driver = null;
        if (dto.getDriverId() != null) {
            driver = driverRepository.findById(dto.getDriverId())
                    .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", dto.getDriverId()));
        }

        Vehicle vehicle = null;
        if (dto.getVehicleId() != null) {
            vehicle = vehicleRepository.findById(dto.getVehicleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));
        }

        Trip trip = tripMapper.toEntity(dto, driver, vehicle);
        Trip savedTrip = tripRepository.save(trip);
        return tripMapper.toDto(savedTrip);
    }

    @Override
    @Transactional(readOnly = true)
    public TripResponseDTO getTripById(Long id) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", id));
        return tripMapper.toDto(trip);
    }

    @Override
    @Transactional(readOnly = true)
    public TripResponseDTO getTripByTripNumber(String tripNumber) {
        Trip trip = tripRepository.findByTripNumber(tripNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "tripNumber", tripNumber));
        return tripMapper.toDto(trip);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TripResponseDTO> getAllTrips(Pageable pageable) {
        return tripRepository.findAll(pageable).map(tripMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TripResponseDTO> getTripsByDriverId(Long driverId, Pageable pageable) {
        return tripRepository.findByDriverId(driverId, pageable).map(tripMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TripResponseDTO> getTripsByVehicleId(Long vehicleId, Pageable pageable) {
        return tripRepository.findByVehicleId(vehicleId, pageable).map(tripMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TripResponseDTO> getTripsByStatus(TripStatus status, Pageable pageable) {
        return tripRepository.findByStatus(status, pageable).map(tripMapper::toDto);
    }

    @Override
    @Transactional
    public TripResponseDTO updateTrip(Long id, TripRequestDTO dto) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", id));

        if (!trip.getTripNumber().equalsIgnoreCase(dto.getTripNumber())
                && tripRepository.existsByTripNumber(dto.getTripNumber())) {
            throw new DuplicateResourceException("Trip", "tripNumber", dto.getTripNumber());
        }

        Driver driver = null;
        if (dto.getDriverId() != null) {
            driver = driverRepository.findById(dto.getDriverId())
                    .orElseThrow(() -> new ResourceNotFoundException("Driver", "id", dto.getDriverId()));
        }

        Vehicle vehicle = null;
        if (dto.getVehicleId() != null) {
            vehicle = vehicleRepository.findById(dto.getVehicleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", dto.getVehicleId()));
        }

        tripMapper.updateEntity(trip, dto, driver, vehicle);
        Trip updatedTrip = tripRepository.save(trip);
        return tripMapper.toDto(updatedTrip);
    }

    @Override
    @Transactional
    public TripResponseDTO updateTripStatus(Long id, TripStatus status) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", id));
        trip.setStatus(status);
        Trip updatedTrip = tripRepository.save(trip);
        return tripMapper.toDto(updatedTrip);
    }

    @Override
    @Transactional
    public void deleteTrip(Long id) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", id));
        tripRepository.delete(trip);
    }
}
