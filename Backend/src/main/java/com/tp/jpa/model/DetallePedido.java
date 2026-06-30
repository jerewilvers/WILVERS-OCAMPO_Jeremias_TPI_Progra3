package com.tp.jpa.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
@EqualsAndHashCode(callSuper = true)
@SuperBuilder
@Entity
public class DetallePedido extends Base {

    @ManyToOne
    @JoinColumn(name = "pedido_id")
    private Pedido pedido;
    private int cantidad;
    private double subTotal;

    @ManyToOne
    @JoinColumn(name = "producto_id")
    private Producto producto;

    public double calcularSubTotal() {
        if (producto != null) {
            this.subTotal = cantidad * producto.getPrecio();
            return this.subTotal;
        }
        this.subTotal = 0;
        return 0;
    }
}
