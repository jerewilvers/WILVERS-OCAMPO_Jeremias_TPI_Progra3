package com.tp.jpa.model;

import com.tp.jpa.model.enums.Rol;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
@EqualsAndHashCode(callSuper = true, onlyExplicitlyIncluded = true)
@SuperBuilder
@Entity
public class Usuario extends Base {

    @OneToMany (mappedBy = "usuario")
    private List<Pedido> pedidos;

    @EqualsAndHashCode.Include
    private String nombre;
    private String apellido;
    private String mail;
    private String celular;
    private String contrasenia;
    @Enumerated (EnumType.STRING)
    private Rol rol;
}
