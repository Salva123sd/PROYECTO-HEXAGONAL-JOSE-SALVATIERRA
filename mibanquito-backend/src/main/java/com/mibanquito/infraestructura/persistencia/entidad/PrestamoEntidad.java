package com.mibanquito.infraestructura.persistencia.entidad;

import com.mibanquito.dominio.modelo.Prestamo;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "prestamos")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PrestamoEntidad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Relación con cliente
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id", nullable = false)
    private ClienteEntidad cliente;

    private BigDecimal montoPrestado;
    private BigDecimal interes;
    private BigDecimal montoTotal;

    private LocalDate fechaPrestamo;
    private LocalDate fechaVencimiento;

    private String estado;

    private String tipoPrenda;
    private String descripcionPrenda;
    private BigDecimal valorEstimado;

    // Relación con documentos
    @OneToMany(mappedBy = "prestamo", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DocumentoEntidad> documentos;

    // =============================
    //     Dominio → Entidad
    // =============================

    public static PrestamoEntidad desdeDominio(Prestamo p) {

        ClienteEntidad refCliente = new ClienteEntidad();
        refCliente.setId(p.getClienteId());

        PrestamoEntidad entidad = new PrestamoEntidad();
        entidad.setId(p.getId());
        entidad.setCliente(refCliente);
        entidad.setMontoPrestado(p.getMontoPrestado());
        entidad.setInteres(p.getInteres());
        entidad.setMontoTotal(p.getMontoTotal());
        entidad.setFechaPrestamo(p.getFechaPrestamo());
        entidad.setFechaVencimiento(p.getFechaVencimiento());
        entidad.setEstado(p.getEstado());
        entidad.setTipoPrenda(p.getTipoPrenda());
        entidad.setDescripcionPrenda(p.getDescripcionPrenda());
        entidad.setValorEstimado(p.getValorEstimado());

        return entidad;
    }

    // =============================
    //     Entidad → Dominio
    // =============================

    public Prestamo haciaDominio() {

        Long clienteId = (cliente != null) ? cliente.getId() : null;

        return new Prestamo(
                id,
                clienteId,
                montoPrestado,
                interes,
                montoTotal,
                fechaPrestamo,
                fechaVencimiento,
                estado,
                tipoPrenda,
                descripcionPrenda,
                valorEstimado
        );
    }
}
