package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Partido;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PartidoRepository extends JpaRepository<Partido, Long> {

    List<Partido> findByTemporadaId(Long temporadaId);

    List<Partido> findByTemporadaIdAndJornada(Long temporadaId, Integer jornada);

    List<Partido> findByTemporadaIdAndDisputadoTrue(Long temporadaId);

    List<Partido> findByTemporadaIdAndDisputadoFalse(Long temporadaId);

}