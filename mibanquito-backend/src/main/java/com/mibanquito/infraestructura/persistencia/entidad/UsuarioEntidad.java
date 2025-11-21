package com.mibanquito.infraestructura.persistencia.entidad;

import com.mibanquito.dominio.modelo.Usuario;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "usuarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioEntidad {

    @Id
    // 🔥 CAMBIO CRÍTICO AQUÍ: Cambiamos IDENTITY a AUTO para mayor compatibilidad
    // IDENTITY es a menudo específico de MySQL; AUTO se adapta mejor a otros ORMs/DBs (como PostgreSQL)
    @GeneratedValue(strategy = GenerationType.AUTO) 
    private Long id;

    // Aseguramos que los nombres de las propiedades coincidan con los de la DB
    private String nombreCompleto; 
    private String negocio;

    @Column(unique = true)
    private String email;

    private String password;
    private String rol;

    // Conversión desde dominio → entidad
    public static UsuarioEntidad desdeDominio(Usuario u) {
        return new UsuarioEntidad(
                u.getId(),
                u.getNombreCompleto(),
                u.getNegocio(),
                u.getEmail(),
                u.getPassword(),
                u.getRol()
        );
    }

    // Conversión entidad → dominio
    public Usuario haciaDominio() {
        return new Usuario(
                id,
                nombreCompleto,
                negocio,
                email,
                password,
                rol
        );
    }
}