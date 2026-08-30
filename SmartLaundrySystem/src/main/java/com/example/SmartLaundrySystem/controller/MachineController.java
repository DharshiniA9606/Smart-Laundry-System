package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.MachineRequest;
import com.example.SmartLaundrySystem.dto.MachineResponse;
import com.example.SmartLaundrySystem.service.MachineService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/machines")
@CrossOrigin(origins = "*")
public class MachineController {

    private final MachineService machineService;

    public MachineController(MachineService machineService) {
        this.machineService = machineService;
    }

    @PostMapping
    public MachineResponse addMachine(@RequestBody MachineRequest request) {
        return machineService.addMachine(request);
    }

    @GetMapping
    public List<MachineResponse> getAllMachines() {
        return machineService.getAllMachines();
    }

    @GetMapping("/{id}")
    public MachineResponse getMachineById(@PathVariable Long id) {
        return machineService.getMachineById(id);
    }

    @PutMapping("/{id}")
    public MachineResponse updateMachine(@PathVariable Long id,
                                         @RequestBody MachineRequest request) {
        return machineService.updateMachine(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteMachine(@PathVariable Long id) {
        machineService.deleteMachine(id);
        return "Machine deleted successfully";
    }
}