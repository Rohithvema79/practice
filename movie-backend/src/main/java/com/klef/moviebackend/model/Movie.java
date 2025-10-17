package com.klef.moviebackend.model;

import jakarta.persistence.*;

@Entity
@Table(name="movies")
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;
    private int availableSeats;

    public Movie() {}
    public Movie(String name, String description, int availableSeats){
        this.name=name; this.description=description; this.availableSeats=availableSeats;
    }

    // getters and setters
    public Long getId(){return id;}
    public void setId(Long id){this.id=id;}
    public String getName(){return name;}
    public void setName(String name){this.name=name;}
    public String getDescription(){return description;}
    public void setDescription(String description){this.description=description;}
    public int getAvailableSeats(){return availableSeats;}
    public void setAvailableSeats(int availableSeats){this.availableSeats=availableSeats;}
}
