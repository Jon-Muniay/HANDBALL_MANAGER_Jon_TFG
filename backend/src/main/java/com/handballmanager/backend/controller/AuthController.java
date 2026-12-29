package com.handballmanager.backend.controller;

import com.handballmanager.backend.dto.RegistroDTO;
import com.handballmanager.backend.dto.UsuarioDTO;
import com.handballmanager.backend.service.UsuarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UsuarioService usuarioService;

    @PostMapping("/registro")
    public ResponseEntity<String> registrarUsuario(
            @Valid @RequestBody RegistroDTO registroDTO) {

        try {
            usuarioService.registrarUsuario(registroDTO);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Usuario registrado correctamente");

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/csrf")
    public CsrfToken obtenerCsrf(CsrfToken token) {
        return token;
    }
    @GetMapping("/me")
    public ResponseEntity<UsuarioDTO> obtenerUsuarioActual(Principal principal) {

        return usuarioService.buscarPorEmail(principal.getName())
                .map(usuario -> ResponseEntity.ok(new UsuarioDTO(usuario)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

}