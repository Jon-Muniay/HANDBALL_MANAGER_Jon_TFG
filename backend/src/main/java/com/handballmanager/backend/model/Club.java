package com.handballmanager.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "clubes")
@Getter
@Setter
@NoArgsConstructor
public class Club {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 50)
    private String ciudad;

    @Column
    private String escudo;

    @Column(nullable = false)
    private Integer anioFundacion;

    @Column(nullable = false, length = 100)
    private String pabellon;

    @Column(nullable = false)
    private Integer capacidadPabellon;

    @Column(nullable = false)
    private Long presupuesto;

    @ManyToOne
    @JoinColumn(name = "partida_id", nullable = false)
    private Partida partida;
}