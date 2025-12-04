package com.example.currencyconverter.model;

import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Setter
@Getter
public class ExchangeResponse {

    private String base;
    private Map<String, Double> rates;

}
