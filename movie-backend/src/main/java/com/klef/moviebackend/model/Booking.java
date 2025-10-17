package com.klef.moviebackend.model;

import jakarta.persistence.*;

@Entity
@Table(name="bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long movieId;
    private String userName;
    private int seatsBooked;

    public Booking() {}
    public Booking(Long movieId, String userName, int seatsBooked){
        this.movieId=movieId; this.userName=userName; this.seatsBooked=seatsBooked;
    }

    // getters and setters
    public Long getId(){return id;}
    public void setId(Long id){this.id=id;}
    public Long getMovieId(){return movieId;}
    public void setMovieId(Long movieId){this.movieId=movieId;}
    public String getUserName(){return userName;}
    public void setUserName(String userName){this.userName=userName;}
    public int getSeatsBooked(){return seatsBooked;}
    public void setSeatsBooked(int seatsBooked){this.seatsBooked=seatsBooked;}
}
