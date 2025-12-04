package com.example.currencyconverter.service;

import com.example.currencyconverter.model.ExchangeResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class CurrencyService {

    public Map<String, Object> convert(String from, String to, double amount) {
        String url = "https://api.exchangerate-api.com/v4/latest/" + from;
        RestTemplate restTemplate = new RestTemplate();
        ExchangeResponse response = restTemplate.getForObject(url, ExchangeResponse.class);

        Map<String, Object> result = new HashMap<>();

        if (response != null && response.getRates().containsKey(to)) {
            double rate = response.getRates().get(to);
            double convertedAmount = rate * amount;

            result.put("convertedAmount", convertedAmount);
            result.put("rate", rate);
        } else {
            result.put("error", "Invalid currency code or API issue");
        }

        return result;
    }
}