package com.tp.jpa.repository;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.repository.CategoriaRepository;
import com.tp.jpa.model.Producto;
import jakarta.persistence.EntityManager;

import java.util.List;

public class CategoriaRepository extends BaseRepository <Categoria> {

    public CategoriaRepository() {
        super(Categoria.class);
    }
        public List<Producto> buscarProductosPorCategoria ( long categoriaId){

            EntityManager em = emf.createEntityManager();

            try {

            /*
            Consulta JPQL: obtiene todos los productos activos (eliminado = false),
            que pertenecen a la categoria recibida por parametro (categoria.id = :categoriaId).
            Se usa un parametro nombrado (:categoriaId) en lugar de concatenar el valor,
            y TypedQuery<Producto> evita tener que castear el resultado.
            */

                List<Producto> lista = em.createQuery("SELECT p FROM Categoria c JOIN c.productos p " + "WHERE p.eliminado = false AND c.id = :categoriaId", Producto.class)
                        .setParameter("catId", categoriaId)
                        .getResultList();
                return lista;

            } catch (Exception e) {
                throw new RuntimeException(e);
            } finally {
                em.close();
            }
        }
}
