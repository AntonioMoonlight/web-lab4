package ru.web.service;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import ru.web.entity.Result;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Stateless
public class PointService {
    @PersistenceContext
    private EntityManager em;

    public Result createResult(Double x, Double y, Double r) {
        try {
            Boolean hit = areaCheck(x, y, r);
            String queryTime = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss yyyy-MM-dd"));
            Result result = new Result(x, y, r, hit, queryTime);

            em.persist(result);
            return result;
        } catch (Exception e) {
            e.printStackTrace();
            return new Result();
        }
    }

    public List<Result> getResults() {
        return em.createQuery("SELECT r FROM Result r", Result.class).getResultList();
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
