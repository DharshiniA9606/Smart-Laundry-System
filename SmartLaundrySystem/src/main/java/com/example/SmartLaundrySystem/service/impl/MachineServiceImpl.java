package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.MachineRequest;
import com.example.SmartLaundrySystem.dto.MachineResponse;
import com.example.SmartLaundrySystem.entity.Machine;
import com.example.SmartLaundrySystem.enums.MachineStatus;
import com.example.SmartLaundrySystem.repository.MachineRepository;
import com.example.SmartLaundrySystem.service.MachineService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MachineServiceImpl implements MachineService {

    private final MachineRepository machineRepository;

    public MachineServiceImpl(MachineRepository machineRepository) {
        this.machineRepository = machineRepository;
    }

    @Override
    public MachineResponse addMachine(MachineRequest request) {

        if (machineRepository.existsByMachineNumber(request.getMachineNumber())) {
            throw new RuntimeException("Machine Number already exists");
        }

        Machine machine = new Machine();

        machine.setMachineNumber(request.getMachineNumber());
        machine.setLocation(request.getLocation());
        machine.setCapacity(request.getCapacity());

        machine.setStatus(MachineStatus.AVAILABLE);
        machine.setActive(true);

        Machine savedMachine = machineRepository.save(machine);

        return mapToResponse(savedMachine);
    }

    @Override
    public MachineResponse updateMachine(Long id, MachineRequest request) {

        Machine machine = machineRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Machine not found"));

        // Prevent duplicate machine numbers
        if (!machine.getMachineNumber().equals(request.getMachineNumber())
                && machineRepository.existsByMachineNumber(request.getMachineNumber())) {

            throw new RuntimeException("Machine Number already exists");
        }

        machine.setMachineNumber(request.getMachineNumber());
        machine.setLocation(request.getLocation());
        machine.setCapacity(request.getCapacity());

        Machine updatedMachine = machineRepository.save(machine);

        return mapToResponse(updatedMachine);
    }

    @Override
    public MachineResponse getMachineById(Long id) {

        Machine machine = machineRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Machine not found"));

        return mapToResponse(machine);
    }

    @Override
    public List<MachineResponse> getAllMachines() {

        return machineRepository.findAll()
                .stream()
                .filter(Machine::isActive)
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    @Override
    public void deleteMachine(Long id) {

        Machine machine = machineRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Machine not found"));

        machine.setActive(false);

        machineRepository.save(machine);
    }

    private MachineResponse mapToResponse(Machine machine) {

        MachineResponse response = new MachineResponse();

        response.setId(machine.getId());
        response.setMachineNumber(machine.getMachineNumber());
        response.setLocation(machine.getLocation());
        response.setCapacity(machine.getCapacity());
        response.setStatus(machine.getStatus());
        response.setActive(machine.isActive());

        return response;
    }
}
