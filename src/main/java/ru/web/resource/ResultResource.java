package ru.web.resource;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import ru.web.ResultRequest;
import ru.web.entity.Result;
import ru.web.service.PointService;

import java.util.List;

@Path("/results")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ResultResource {

    @EJB
    private PointService pointService;

    @GET
    public List<Result> getResults() {
        return pointService.getResults();
    }

    @POST
    public Result addResult(ResultRequest request) {
        return pointService.createResult(request.getX(), request.getY(), request.getR());
    }
}
