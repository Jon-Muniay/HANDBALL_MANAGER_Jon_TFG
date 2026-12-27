package com.handballmanager.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "temporadas")
@Getter
@Setter
@NoArgsConstructor
public class Temporada {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer anioInicio;

    @Column(nullable = false)
    private Integer anioFin;

    @Column(nullable = false)
    private Integer jornadaActual = 1;

    @Column(nullable = false)
    private Boolean finalizada = false;

    @ManyToOne
    @JoinColumn(name = "partida_id", nullable = false)
    private Partida partida;
}