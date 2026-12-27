package com.handballmanager.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "partidos")
@Getter
@Setter
@NoArgsConstructor
public class Partido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "local_id", nullable = false)
    private Club local;

    @ManyToOne
    @JoinColumn(name = "visitante_id", nullable = false)
    private Club visitante;

    @Column
    private Integer golesLocal;

    @Column
    private Integer golesVisitante;

    @Column(nullable = false)
    private Integer jornada;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private Boolean disputado = false;

    @ManyToOne
    @JoinColumn(name = "temporada_id", nullable = false)
    private Temporada temporada;
}