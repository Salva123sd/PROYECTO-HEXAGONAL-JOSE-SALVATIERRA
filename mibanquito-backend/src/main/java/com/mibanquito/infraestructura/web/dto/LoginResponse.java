package com.mibanquito.infraestructura.web.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;

public record LoginResponse(
        @JsonProperty("id") Long id,
        @JsonProperty("nombreCompleto") String nombreCompleto,
        @JsonProperty("negocio") String negocio,
        @JsonProperty("email") String email,
        @JsonProperty("rol") String rol,
        @JsonProperty("token") String token
) {
    @JsonCreator
    public LoginResponse {}
}
