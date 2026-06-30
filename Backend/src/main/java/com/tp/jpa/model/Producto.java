package com.tp.jpa.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
@EqualsAndHashCode(callSuper = false, onlyExplicitlyIncluded = true)
@SuperBuilder
@Entity
public class Producto extends Base {

    @Column(name = "nombre_producto",nullable = false,length = 100)
    private String nombre;
    @EqualsAndHashCode.Include
    private String descripcion;
    @EqualsAndHashCode.Include
    private double precio;
    private int stock;
    private String imagen;
    private Boolean disponible;
    @ToString.Exclude

    @ManyToOne
    @JoinColumn(name = "categoria_id")
    private Categoria categoria;

}
