package com.logimind.logimindbackendmaven.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "fuel_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FuelRecord extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id")
    private Driver driver;

    @Column(name = "refuel_date", nullable = false)
    private LocalDateTime refuelDate;

    @Column(name = "liters", nullable = false)
    private Double liters;

    @Column(name = "cost_per_liter", nullable = false)
    private Double costPerLiter;

    @Column(name = "total_cost", nullable = false)
    private Double totalCost;

    @Column(name = "odometer_reading")
    private Double odometerReading;

    @Column(name = "gas_station_location")
    private String gasStationLocation;
}
