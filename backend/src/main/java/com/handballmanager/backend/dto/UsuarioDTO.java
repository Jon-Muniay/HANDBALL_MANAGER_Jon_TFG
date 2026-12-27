package com.handballmanager.backend.dto;

import com.handballmanager.backend.model.Usuario;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class UsuarioDTO {

    private Long id;
    private String nombreUsuario;
    private String email;
    private String fotoPerfil;
    private LocalDateTime fechaRegistro;

    public UsuarioDTO(Usuario usuario) {
        this.id = usuario.getId();
        this.nombreUsuario = usuario.getNombreUsuario();
        this.email = usuario.getEmail();
        this.fotoPerfil = usuario.getFotoPerfil();
        this.fechaRegistro = usuario.getFechaRegistro();
    }
}