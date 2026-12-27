package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Entrenador;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EntrenadorRepository extends JpaRepository<Entrenador, Long> {

    Optional<Entrenador> findByPartidaId(Long partidaId);

    Optional<Entrenador> findByClubId(Long clubId);

}