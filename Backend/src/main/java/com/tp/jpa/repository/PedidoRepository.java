package com.tp.jpa.repository;

import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.enums.Estado;
import jakarta.persistence.EntityManager;
import com.tp.jpa.model.DetallePedido;
import com.tp.jpa.model.Producto;
import jakarta.persistence.EntityTransaction;

import java.util.List;


public class PedidoRepository extends BaseRepository<Pedido> {

    public PedidoRepository() {
        super(Pedido.class);
    }

    public List<Pedido> buscarPorEstado(Estado estado) {

        EntityManager em = emf.createEntityManager();

        try {

            /*
             Consulta JPQL:
             obtiene todos los pedidos activos (eliminado = false)
             cuyo estado coincide con el estado recibido por parámetro
             (estado = :estado).
             Se utiliza el parámetro nombrado :estado para evitar
             concatenar valores directamente en la consulta.
            */

            List<Pedido> lista = em.createQuery("SELECT p FROM Pedido p WHERE p.eliminado = false AND p.estado = :estado", Pedido.class)
                    .setParameter("estado", estado)
                    .getResultList();
            return lista;

        }catch (Exception e){
            throw new RuntimeException(e);
        } finally {
            em.close();
        }
    }

    public Pedido crearPedidoConDetalles(Pedido pedido) {

        EntityManager em = emf.createEntityManager();
        EntityTransaction tx = em.getTransaction();

        try {
            tx.begin();

            for (DetallePedido detalle : pedido.getDetalles()) {

                Producto producto = em.find(
                        Producto.class,
                        detalle.getProducto().getId()
                );

                if (producto == null) {
                    throw new RuntimeException("Producto no encontrado.");
                }

                if (producto.isEliminado()) {
                    throw new RuntimeException("El producto '" + producto.getNombre() + "' está dado de baja.");
                }

                if (!Boolean.TRUE.equals(producto.getDisponible())) {
                    throw new RuntimeException("El producto '" + producto.getNombre() + "' no está disponible.");
                }

                if (detalle.getCantidad() <= 0) {
                    throw new RuntimeException("La cantidad debe ser mayor a 0.");
                }

                if (producto.getStock() < detalle.getCantidad()) {
                    throw new RuntimeException("Stock insuficiente para el producto: " + producto.getNombre());
                }

                detalle.setProducto(producto);

                detalle.setSubTotal(detalle.calcularSubTotal());

                producto.setStock(
                        producto.getStock() - detalle.getCantidad()
                );
            }

            pedido.calcularTotal();

            em.persist(pedido);

            tx.commit();

            return pedido;

        } catch (Exception e) {

            if (tx.isActive()) {
                tx.rollback();
            }

            throw new RuntimeException("No se pudo crear el pedido: " + e.getMessage(),
                    e
            );

        } finally {
            em.close();
        }
    }

}


