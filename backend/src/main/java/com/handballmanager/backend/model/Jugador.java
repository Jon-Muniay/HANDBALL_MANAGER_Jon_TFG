package com.handballmanager.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "jugadores")
@Getter
@Setter
@NoArgsConstructor
public class Jugador {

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

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Posicion posicion;

    @Column(nullable = false)
    private Integer dorsal;

    @Column(nullable = false)
    private Integer altura;

    @Column(nullable = false)
    private Integer peso;



    @Column
    private String foto;

    @Min(1)
    @Max(100)
    @Column(nullable = false)
    private int ataque;

    @Min(1)
    @Max(100)
    @Column(nullable = false)
    private int defensa;

    @Min(1)
    @Max(100)
    @Column(nullable = false)
    private int resistencia;

    @Column(nullable = false)
    private Integer salario;

    @Column(nullable = false)
    private Long valorMercado;

    @ManyToOne
    @JoinColumn(name = "club_id", nullable = false)
    private Club club;

    @Transient
    public int getMedia() {
        return Math.round((ataque + defensa + resistencia) / 3.0f);
    }
}