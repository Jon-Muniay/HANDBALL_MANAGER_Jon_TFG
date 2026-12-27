package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Jugador;
import com.handballmanager.backend.model.Posicion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JugadorRepository extends JpaRepository<Jugador, Long> {

    List<Jugador> findByClubId(Long clubId);

    List<Jugador> findByClubIdAndPosicion(Long clubId, Posicion posicion);

    List<Jugador> findByClubPartidaId(Long partidaId);

}