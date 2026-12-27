package com.handballmanager.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "entrenadores")
@Getter
@Setter
@NoArgsConstructor
public class Entrenador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(nullable = false)
    private LocalDate fechaNacimiento;

    @Column(nullable = false, length = 50)
    private String nacionalidad;

    @Column
    private String fotoEntrenador;

    @OneToOne
    @JoinColumn(name = "partida_id", nullable = false, unique = true)
    private Partida partida;

    @OneToOne
    @JoinColumn(name = "club_id", nullable = false, unique = true)
    private Club club;
}