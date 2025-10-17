import { useState, useEffect } from "react";
import axios from "axios";
import { API_MOVIE, API_BOOKING } from "./config";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Snackbar,
  Alert,
  Box,
  Divider,
  Chip
} from "@mui/material";

function App() {
  // Movies
  const [movies, setMovies] = useState([]);
  const [movieName, setMovieName] = useState("");
  const [movieDesc, setMovieDesc] = useState("");
  const [movieSeats, setMovieSeats] = useState(0);
  const [editingMovie, setEditingMovie] = useState(null);

  // Bookings
  const [bookings, setBookings] = useState([]);
  const [bookingMovieId, setBookingMovieId] = useState("");
  const [userName, setUserName] = useState("");
  const [seatsBooked, setSeatsBooked] = useState(1);

  // Search
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  // Snackbar
  const [message, setMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // Fetch all movies
  const fetchMovies = async () => {
    try {
      const res = await axios.get(API_MOVIE);
      setMovies(res.data);
    } catch {
      showMessage("Failed to fetch movies");
    }
  };

  // Fetch all bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(API_BOOKING);
      setBookings(res.data);
    } catch {
      showMessage("Failed to fetch bookings");
    }
  };

  useEffect(() => {
    fetchMovies();
    fetchBookings();
  }, []);

  // Movies CRUD
  const createMovie = async () => {
    try {
      await axios.post(API_MOVIE, { name: movieName, description: movieDesc, availableSeats: movieSeats });
      resetMovieForm();
      fetchMovies();
      showMessage("Movie added!");
    } catch { showMessage("Failed to add movie"); }
  };

  const updateMovie = async () => {
    try {
      await axios.put(`${API_MOVIE}/${editingMovie.id}`, { name: movieName, description: movieDesc, availableSeats: movieSeats });
      resetMovieForm();
      fetchMovies();
      showMessage("Movie updated!");
    } catch { showMessage("Failed to update movie"); }
  };

  const deleteMovie = async (id) => {
    try { await axios.delete(`${API_MOVIE}/${id}`); fetchMovies(); showMessage("Movie deleted!"); }
    catch { showMessage("Failed to delete movie"); }
  };

  const editMovie = (movie) => {
    setEditingMovie(movie);
    setMovieName(movie.name);
    setMovieDesc(movie.description);
    setMovieSeats(movie.availableSeats);
  };

  const resetMovieForm = () => { setEditingMovie(null); setMovieName(""); setMovieDesc(""); setMovieSeats(0); }

  // Booking
  const createBooking = async () => {
    if(!bookingMovieId || !userName || seatsBooked<1){ showMessage("Fill all booking fields"); return; }
    try {
      const res = await axios.post(API_BOOKING, { movieId: bookingMovieId, userName, seatsBooked });
      if(res.data){
        showMessage("Booking successful!");
        fetchBookings();
        setBookingMovieId(""); setUserName(""); setSeatsBooked(1);
        fetchMovies();
      } else showMessage("Booking failed: not enough seats");
    } catch { showMessage("Booking failed"); }
  };

  // Search
  const searchMovieById = async () => {
    if(!searchId.trim()){ showMessage("Enter Movie ID"); return; }
    try {
      const res = await axios.get(`${API_MOVIE}/${searchId}`);
      setSearchResult(res.data);
      showMessage("Movie found!");
    } catch { setSearchResult(null); showMessage("Movie not found"); }
  };

  const showMessage = (msg) => { setMessage(msg); setOpenSnackbar(true); }

  return (
    <div>
      <AppBar position="static" color="secondary">
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1 }}>🎬 Movie Booking App</Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        {/* Movie Form */}
        <Typography variant="h6">{editingMovie ? "Edit Movie" : "Add Movie"}</Typography>
        <TextField label="Movie Name" fullWidth margin="normal" value={movieName} onChange={(e)=>setMovieName(e.target.value)} />
        <TextField label="Description" fullWidth margin="normal" value={movieDesc} onChange={(e)=>setMovieDesc(e.target.value)} />
        <TextField label="Available Seats" type="number" fullWidth margin="normal" value={movieSeats} onChange={(e)=>setMovieSeats(parseInt(e.target.value))} />
        <Button variant="contained" color={editingMovie?"warning":"primary"} onClick={editingMovie?updateMovie:createMovie} sx={{mr:2}}>{editingMovie?"Update":"Add Movie"}</Button>
        {editingMovie && <Button variant="outlined" color="error" onClick={resetMovieForm}>Cancel</Button>}

        <Divider sx={{my:4}}/>

        {/* Search Movie */}
        <Typography variant="h6">Search Movie by ID</Typography>
        <Box sx={{display:"flex",alignItems:"center",mb:3}}>
          <TextField label="Movie ID" value={searchId} onChange={(e)=>setSearchId(e.target.value)} sx={{mr:2}}/>
          <Button variant="contained" onClick={searchMovieById}>Get</Button>
        </Box>
        {searchResult && <Card sx={{mb:3,backgroundColor:"#f0f8ff"}}><CardContent>
          <Typography variant="subtitle2">ID: {searchResult.id}</Typography>
          <Typography variant="h6">{searchResult.name}</Typography>
          <Typography>{searchResult.description}</Typography>
          <Chip label={`Seats: ${searchResult.availableSeats}`} color="primary" sx={{mt:1}}/>
        </CardContent></Card>}

        {/* Movie List */}
        <Typography variant="h6" sx={{mb:2}}>All Movies</Typography>
        <Grid container spacing={2}>
          {movies.map(movie=>(
            <Grid item xs={12} sm={6} md={4} key={movie.id}>
              <Card sx={{backgroundColor:"#f9f9f9"}}>
                <CardContent>
                  <Typography variant="subtitle2">ID: {movie.id}</Typography>
                  <Typography variant="h6">{movie.name}</Typography>
                  <Typography>{movie.description}</Typography>
                  <Chip label={`Seats: ${movie.availableSeats}`} color="secondary" sx={{mt:1}}/>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={()=>editMovie(movie)}>Edit</Button>
                  <Button size="small" color="error" onClick={()=>deleteMovie(movie.id)}>Delete</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{my:4}}/>

        {/* Booking */}
        <Typography variant="h6">Create Booking</Typography>
        <TextField label="Movie ID" value={bookingMovieId} onChange={(e)=>setBookingMovieId(e.target.value)} sx={{mr:2}}/>
        <TextField label="Your Name" value={userName} onChange={(e)=>setUserName(e.target.value)} sx={{mr:2}}/>
        <TextField label="Seats" type="number" value={seatsBooked} onChange={(e)=>setSeatsBooked(parseInt(e.target.value))} sx={{mr:2,width:100}}/>
        <Button variant="contained" color="success" onClick={createBooking}>Book</Button>

        {/* Bookings List */}
        <Typography variant="h6" sx={{mt:4}}>All Bookings</Typography>
        <Grid container spacing={2} sx={{mt:1}}>
          {bookings.map(b=>{
            const movieName = movies.find(m=>m.id===b.movieId)?.name || "Unknown";
            return <Grid item xs={12} sm={6} md={4} key={b.id}>
              <Card sx={{backgroundColor:"#fff3e0"}}>
                <CardContent>
                  <Typography variant="subtitle2">Booking ID: {b.id}</Typography>
                  <Typography variant="body1">{b.userName}</Typography>
                  <Typography variant="body2">Movie: {movieName}</Typography>
                  <Typography variant="body2">Seats: {b.seatsBooked}</Typography>
                </CardContent>
              </Card>
            </Grid>
          })}
        </Grid>

      </Container>

      <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={()=>setOpenSnackbar(false)}>
        <Alert severity="info">{message}</Alert>
      </Snackbar>
    </div>
  );
}

export default App;
