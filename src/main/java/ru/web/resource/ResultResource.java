package ru.web.resource;

import jakarta.ejb.EJB;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import ru.web.ResultRequest;
import ru.web.entity.Result;
import ru.web.service.PointService;

import java.util.List;

@Path("/results")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ResultResource {

    @EJB private PointService pointService;
    @Context HttpServletRequest request;

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getResults(@Context HttpServletRequest request) {
        HttpSession session = request.getSession(false);

        if (session != null) {
            Object userObj = session.getAttribute("user");

            if (userObj != null) {
                String username = userObj.toString();
                List<Result> saved = pointService.getResultsForUser(username);
                return Response.ok(saved).build();
            }
        } else {
            System.out.println("ResultResource: SESSION IS NULL");
        }

        return Response.status(Response.Status.UNAUTHORIZED).build();
    }

    @POST
    public Response addResult(ResultRequest requestData, @Context HttpServletRequest request) {
        HttpSession session = request.getSession(false);

        if (session != null) {
            Object userObj = session.getAttribute("user");

            if (userObj != null) {
                String username = userObj.toString();
                Result saved = pointService.saveResult(requestData.getX(), requestData.getY(), requestData.getR(), username);
                return Response.ok(saved).build();
            }
        } else {
            System.out.println("ResultResource: SESSION IS NULL");
        }

        return Response.status(Response.Status.UNAUTHORIZED).build();
    }

    private String getCurrentUser() {
        Object user = request.getAttribute("user");
        return (user != null) ? user.toString() : null;
    }
}
