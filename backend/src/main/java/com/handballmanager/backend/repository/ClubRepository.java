package com.handballmanager.backend.repository;

import com.handballmanager.backend.model.Club;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ClubRepository extends JpaRepository<Club, Long> {

    List<Club> findByPartidaId(Long partidaId);

    Optional<Club> findByIdAndPartidaId(Long id, Long partidaId);

}