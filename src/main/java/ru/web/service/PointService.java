package ru.web.service;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PersistenceContext;
import ru.web.entity.Result;
import ru.web.entity.User;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Stateless
public class PointService {
    @PersistenceContext
    private EntityManager em;

    public Result saveResult(Double x, Double y, Double r, String username) {
        User owner =  findUserByUsername(username);
        if (owner == null) return null;

        Result res = createResult(x, y, r);
        res.setOwner(owner);

        em.persist(res);
        return res;
    }

    public List<Result> getResultsForUser(String username) {
        return em.createQuery("SELECT r FROM Result r WHERE r.owner.username = :username", Result.class)
                .setParameter("username", username)
                .getResultList();
    }

    private Result createResult(Double x, Double y, Double r) {
        try {
            Boolean hit = areaCheck(x, y, r);
            String queryTime = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss yyyy-MM-dd"));
            Result result = new Result(x, y, r, hit, queryTime);

            return result;
        } catch (Exception e) {
            e.printStackTrace();
            return new Result();
        }
    }

    private User findUserByUsername(String username) {
        try {
            return em.createQuery("SELECT u FROM User u WHERE u.username = :username", User.class)
                    .setParameter("username", username)
                    .getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    private Boolean areaCheck(Double x, Double y, Double r) {
        // 1st Q
        if (x >= 0 && y >= 0 && (x * x + y * y <= (r / 2) * (r / 2))) {
            return true;
        }
        // 2nd Q
        if (x <= 0 && y >= 0 && x >= -r && y <= r) {
            return true;
        }
        // 3rd Q
        return x <= 0 && y <= 0 && (x + y >= -r / 2);
    }
}
