package ru.web;

import jakarta.annotation.Resource;
import jakarta.faces.bean.SessionScoped;
import jakarta.faces.context.FacesContext;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.UserTransaction;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class AreaCheckBean implements Serializable {

    @PersistenceContext(unitName = "ru.web.Result")
    private EntityManager em;

    private Double x;
    private Double y;
    private Double r = 1.0;

    private final List<Result> results =  new ArrayList<Result>();

    @Resource
    private UserTransaction utx;

    public void checkPoint() {
        try {
            utx.begin();

            Result result = new Result();
            result.setX(x);
            result.setY(y);
            result.setR(r);
            result.setHit(areaCheck(x, y, r));
            result.setQueryTime(LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss")));

            em.persist(result);
            utx.commit();
            results.add(0, result);
        } catch (Exception e) {
            try {
                utx.rollback();
            } catch (Exception e1) {
                e1.printStackTrace();
            }
            e.printStackTrace();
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

    public String getCurrentTime() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss"));
    }

    public void checkGraph() {
        Map<String, String> params = FacesContext.getCurrentInstance().getExternalContext().getRequestParameterMap();
        try {
            String xStr = params.get("xMath");
            String yStr = params.get("yMath");
            if (xStr != null && yStr != null) {
                this.x = Double.parseDouble(xStr);
                this.y = Double.parseDouble(yStr);
                checkPoint();
            }
        } catch (Exception e) { e.printStackTrace(); }
    }

    public Double getX() { return x; }
    public void setX(Double x) { this.x = x; }
    public Double getY() { return y; }
    public void setY(Double y) { this.y = y; }
    public Double getR() { return r; }
    public void setR(Double r) { this.r = r; }
    public List<Result> getResults() { return results; }
}
