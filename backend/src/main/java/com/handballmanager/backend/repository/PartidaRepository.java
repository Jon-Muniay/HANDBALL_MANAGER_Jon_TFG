package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Partida;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PartidaRepository extends JpaRepository<Partida, Long> {

    Optional<Partida> findByUsuarioId(Long usuarioId);

    boolean existsByUsuarioId(Long usuarioId);

}