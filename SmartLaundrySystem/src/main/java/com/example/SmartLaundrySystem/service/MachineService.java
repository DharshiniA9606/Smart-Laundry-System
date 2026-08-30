package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.MachineRequest;
import com.example.SmartLaundrySystem.dto.MachineResponse;

import java.util.List;

public interface MachineService {

    MachineResponse addMachine(MachineRequest request);

    MachineResponse updateMachine(Long id, MachineRequest request);

    MachineResponse getMachineById(Long id);

    List<MachineResponse> getAllMachines();

    void deleteMachine(Long id);

}
