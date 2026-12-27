package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Temporada;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TemporadaRepository extends JpaRepository<Temporada, Long> {

    List<Temporada> findByPartidaId(Long partidaId);

    Optional<Temporada> findByPartidaIdAndFinalizadaFalse(Long partidaId);

}