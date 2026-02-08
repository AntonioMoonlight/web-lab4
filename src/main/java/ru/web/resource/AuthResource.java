package ru.web.resource;

import jakarta.ejb.EJB;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import ru.web.UserCredentials;
import ru.web.service.AuthService;

@Path("/auth")
public class AuthResource {

    @EJB private AuthService authService;
    @Context private HttpServletRequest request;

    @POST
    @Path("/login")
    public Response login(UserCredentials userCredentials) {
        if (authService.login(userCredentials.getUsername(), userCredentials.getPassword())) {
            request.getSession(true).setAttribute("user", userCredentials.getUsername());
            return Response.ok().build();
        }
        return Response.status(Response.Status.UNAUTHORIZED).build();
    }

    @POST
    @Path("/register")
    public Response register(UserCredentials userCredentials) {
        if (authService.register(userCredentials.getUsername(), userCredentials.getPassword())) {
            request.getSession(true).setAttribute("user", userCredentials.getUsername());
            return Response.ok().build();
        }
        return Response.status(Response.Status.CONFLICT).build();
    }

    @POST
    @Path("/logout")
    public Response logout() {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        return Response.ok().build();
    }

    @GET
    @Path("/check")
    @Produces(MediaType.APPLICATION_JSON)
    public Response check() {
        Object user = request.getSession().getAttribute("user");
        if (user != null) {
            return Response.ok("{\"username\":\"" + user + "\"}").build();
        }
        return Response.status(Response.Status.UNAUTHORIZED).build();
    }
}
