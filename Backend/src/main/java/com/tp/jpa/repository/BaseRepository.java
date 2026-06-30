package com.tp.jpa.repository;

import com.tp.jpa.model.Base;
import com.tp.jpa.util.JPAUtil;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.EntityTransaction;

import java.util.List;
import java.util.Optional;

public class BaseRepository<T extends Base> {
    protected final Class<T> clazz;
    protected final EntityManagerFactory emf;

    public BaseRepository(Class<T> entityClass) {
        this.clazz = entityClass;
        this.emf = JPAUtil.getEntityManagerFactory();
    }

    public T guardar(T entidad) {

        EntityManager em = emf.createEntityManager();
        EntityTransaction tx = em.getTransaction();
        try {
            tx.begin();
            T aux;
            if (entidad.getId() == null) {
                em.persist(entidad);
                aux = entidad;
            }  else {
                aux = em.merge(entidad);
            }
            tx.commit();

            return aux;

        } catch (Exception e) {

            if (tx.isActive()){
                tx.rollback();
            }
            throw new RuntimeException(e);

        }finally {
            em.close();
        }

    }

    public Optional<T> buscarPorId(long id) {

        EntityManager em = emf.createEntityManager();

        try {
            T encontrado = em.find(clazz, id);

            if (encontrado != null) {
                return Optional.of(encontrado);
            }
            return Optional.empty();

        } catch (Exception e) {

            throw new RuntimeException(e);

        } finally {
            em.close();
        }
    }

    public List<T> listarActivos() {
        EntityManager em = emf.createEntityManager();

        try {
            List<T> lista = em.createQuery("SELECT e FROM " + clazz.getSimpleName() + " e WHERE e.eliminado = false", clazz).getResultList();

            return lista;

        } catch (Exception e) {

            throw new RuntimeException(e);

        }  finally {
            em.close();
        }

    }

    public boolean eliminarLogico(Long id) {

        EntityManager em = emf.createEntityManager();
        EntityTransaction tx = em.getTransaction();

        try {
            T encontrado = em.find(clazz, id);

            if (encontrado != null) {

                tx.begin();
                encontrado.setEliminado(true);
                em.merge(encontrado);
                tx.commit();
                return true;
            }
            return false;
        }  catch (Exception e) {

            if  (tx.isActive()) {
                tx.rollback();
            }
            throw new RuntimeException(e);

        }  finally {
            em.close();
        }
    }
}
