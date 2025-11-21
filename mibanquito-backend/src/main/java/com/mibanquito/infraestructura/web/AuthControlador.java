package com.mibanquito.infraestructura.web;

import com.mibanquito.dominio.modelo.Usuario;
import com.mibanquito.dominio.puertos.entrada.LoginCasoUso;
import com.mibanquito.dominio.puertos.entrada.RegistrarUsuarioCasoUso;
import com.mibanquito.infraestructura.web.dto.LoginRequest;
import com.mibanquito.infraestructura.web.dto.LoginResponse;
import com.mibanquito.infraestructura.web.dto.RegistroRequest;
import com.mibanquito.security.jwt.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/auth")
public class AuthControlador {

    private final RegistrarUsuarioCasoUso registrar;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthControlador(RegistrarUsuarioCasoUso registrar, AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
        this.registrar = registrar;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<Long> register(@RequestBody RegistroRequest req) {
        Long id = registrar.registrar(req.nombreCompleto(), req.negocio(), req.email(), req.password());
        return ResponseEntity.ok(id);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest req) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(req.email(), req.password()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtil.generateJwtToken(authentication);

            // Obtener el usuario autenticado del objeto Authentication
            // UserDetailsServiceImpl devuelve un objeto Usuario, que implementa UserDetails
            Usuario authenticatedUser = (Usuario) authentication.getPrincipal();
            System.out.println("Authenticated User: " + authenticatedUser.toString());
            System.out.println("Generated JWT: " + jwt);

            LoginResponse resp = new LoginResponse(
                    authenticatedUser.getId(),
                    authenticatedUser.getNombreCompleto(),
                    authenticatedUser.getNegocio(),
                    authenticatedUser.getEmail(),
                    authenticatedUser.getRol(),
                    jwt
            );
            return ResponseEntity.ok(resp);
        } catch (AuthenticationException e) {
            // Manejar excepciones de autenticación
            // Por ejemplo, BadCredentialsException para credenciales inválidas
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Error de autenticación: " + e.getMessage(), e);
        }
    }
}
