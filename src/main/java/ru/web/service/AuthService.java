package ru.web.service;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import ru.web.entity.User;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.List;

@Stateless
public class AuthService {
    @PersistenceContext
    private EntityManager em;

    public boolean register(String login, String password) {

        if (findUser(login) != null) { return false; }

        User user = new User();
        user.setUsername(login.toLowerCase().trim());
        user.setPasswordHash(hashPassword(password, login.toLowerCase().trim()));
        em.persist(user);
        return true;
    }

    public boolean login(String username, String passwordInput) {

        User user = findUser(username);

        if (user == null) { return false; }

        String hashedInput = hashPassword(passwordInput, username.toLowerCase());
        return hashedInput.equals(user.getPasswordHash());
    }

    private String hashPassword(String password, String salt) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            String saltedPassword = salt + password;
            byte[] hash = digest.digest(saltedPassword.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("алгоритм не найден", e);
        }
    }

    private User findUser(String username) {
        List<User> users = em.createQuery("SELECT u FROM User u WHERE u.username = :username", User.class)
                .setParameter("username", username.toLowerCase().trim())
                .getResultList();
        return users.isEmpty() ? null : users.get(0);
    }
}
