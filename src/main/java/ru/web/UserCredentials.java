package ru.web;

import java.io.Serializable;

public class UserCredentials implements Serializable {
    private String username;
    private String password;

    public UserCredentials() {}

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
