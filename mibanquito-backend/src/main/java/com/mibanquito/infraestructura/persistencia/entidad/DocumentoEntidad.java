package com.mibanquito.infraestructura.persistencia.entidad;

import com.mibanquito.dominio.modelo.DocumentoPrestamo;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "documentos_prestamo")
@Data
@NoArgsConstructor
public class DocumentoEntidad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prestamo_id", nullable = false)
    private PrestamoEntidad prestamo;

    private String nombreArchivo;
    private String rutaArchivo;
    private Long tamanioBytes;
    private LocalDateTime fechaSubida;

    // =============================
    //      Dominio → Entidad
    // =============================
    public static DocumentoEntidad desdeDominio(DocumentoPrestamo d) {

        PrestamoEntidad refPrestamo = new PrestamoEntidad();
        refPrestamo.setId(d.getPrestamoId());

        DocumentoEntidad entidad = new DocumentoEntidad();
        entidad.setId(d.getId());
        entidad.setPrestamo(refPrestamo);
        entidad.setNombreArchivo(d.getNombreArchivo());
        entidad.setRutaArchivo(d.getRutaArchivo());
        entidad.setTamanioBytes(d.getTamanioBytes());
        entidad.setFechaSubida(d.getFechaSubida());

        return entidad;
    }

    // =============================
    //      Entidad → Dominio
    // =============================
    public DocumentoPrestamo haciaDominio() {

        Long prestamoId = (prestamo != null ? prestamo.getId() : null);

        return new DocumentoPrestamo(
                id,
                prestamoId,
                nombreArchivo,
                rutaArchivo,
                tamanioBytes,
                fechaSubida
        );
    }
}
