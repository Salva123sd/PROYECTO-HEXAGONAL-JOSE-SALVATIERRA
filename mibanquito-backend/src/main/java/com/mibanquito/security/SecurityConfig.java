package com.mibanquito.security;

import com.mibanquito.security.jwt.JwtAuthenticationEntryPoint;
import com.mibanquito.security.jwt.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final UserDetailsService userDetailsService;

    // ========= AUTH PROVIDER (usa tu UserDetailsService + BCrypt) =========
    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    // ======================= PASSWORD ENCODER ============================
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // ============================= CORS ==================================
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        // Puertos donde corre tu frontend (Vite 5173 / 5175, etc.)
        configuration.setAllowedOriginPatterns(List.of(
                "http://localhost:5173",
                "http://localhost:5175",
                "http://localhost:3000"
        ));

        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    // ====================== SECURITY FILTER CHAIN ========================
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            // Sin CSRF porque usamos JWT
            .csrf(csrf -> csrf.disable())
            // CORS con la config anterior
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            // Manejo de errores de autenticación (401)
            .exceptionHandling(ex -> ex.authenticationEntryPoint(jwtAuthenticationEntryPoint))
            // Sin sesión, todo stateless con JWT
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            // QUÉ RUTAS SON PÚBLICAS Y CUÁLES REQUIEREN TOKEN
            .authorizeHttpRequests(auth -> auth
                // Login / register
                .requestMatchers("/auth/**").permitAll()

                // Si tienes alguna API pública, la dejas aquí
                .requestMatchers("/api/v1/**").permitAll()
                .requestMatchers("/prestamos/cliente/**").authenticated()
                .requestMatchers("/prestamos/**").authenticated()
                // Opcional: permitir OPTIONS (útil para CORS en navegadores)
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // TODO lo demás requiere JWT
                .anyRequest().authenticated()
            );

        // Para permitir cosas como H2-console si lo usas (no obligatorio)
        http.headers(headers -> headers.frameOptions(frame -> frame.disable()));

        // Conectar nuestro provider y el filtro JWT
        http.authenticationProvider(authenticationProvider());
        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
