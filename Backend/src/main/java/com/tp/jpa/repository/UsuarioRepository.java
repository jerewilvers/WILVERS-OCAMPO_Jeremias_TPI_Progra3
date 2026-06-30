package com.tp.jpa.repository;

import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.Usuario;
import jakarta.persistence.EntityManager;

import java.util.List;
import java.util.Optional;

/**
 * Repositorio de Usuario. Además del CRUD heredado implementa la búsqueda
 * de un usuario activo por su mail.
 */
public class UsuarioRepository extends BaseRepository<Usuario> {

    public UsuarioRepository() {
        super(Usuario.class);
    }

    /**
     * Retorna el usuario activo con el mail indicado.
     */
    public Optional<Usuario> buscarPorMail(String mail) {

        EntityManager em = emf.createEntityManager();

        try {

            /*
            Consulta JPQL:
            busca un usuario activo filtrando por su mail.
            Se utiliza el parámetro nombrado :mail para evitar
            concatenar valores en la consulta.
            */

            List<Usuario> lista = em.createQuery("SELECT e FROM Usuario e WHERE e.eliminado = false AND e.mail = :mail", Usuario.class)
                    .setParameter("mail", mail)
                    .getResultList();
            if (lista.isEmpty()) {
                return lista.isEmpty()
                        ? Optional.empty()
                        : Optional.of(lista.get(0));
            }
        } catch (Exception e) {
            throw new RuntimeException(e);
        } finally {
            em.close();
        }
        return Optional.empty();
    }

    public List<Pedido> buscarPorUsuario(Long idUsuario) {

        EntityManager em = emf.createEntityManager();

        try {

            /*
             Consulta JPQL:
             obtiene todos los pedidos activos (eliminado = false)
             que pertenecen al usuario recibido por parámetro
             mediante su ID (usuario.id = :uid).
             Se utiliza el parámetro nombrado :uid para evitar
             concatenar valores directamente en la consulta.
             */

            List<Pedido> lista = em.createQuery("SELECT p FROM Usuario u JOIN u.pedidos p " + " WHERE p.eliminado = false AND u.id = :idUsuario", Pedido.class)
                    .setParameter("idUsuario", idUsuario)
                    .getResultList();
            return lista;


        } catch (Exception e) {
            throw new RuntimeException(e);
        } finally {
            em.close();
        }
    }
}