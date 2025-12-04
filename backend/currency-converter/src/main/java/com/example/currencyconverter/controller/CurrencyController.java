package com.example.currencyconverter.controller;

import com.example.currencyconverter.service.CurrencyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow React to call API
public class CurrencyController {

    @Autowired
    private CurrencyService currencyService;

    @GetMapping("/convert")
    public Map<String, Object> convertCurrency(@RequestParam String from,
                                               @RequestParam String to,
                                               @RequestParam double amount) {
        return currencyService.convert(from, to, amount);
    }
}
