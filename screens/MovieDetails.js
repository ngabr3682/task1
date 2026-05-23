import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import axios from "axios";

export default function MovieDetails({ route }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    const res = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=aa6fc65fcedb7431af3ac2fbe6484cd0`
    );
    setMovie(res.data);
  };

  if (!movie) return <Text>Loading...</Text>;

  return (
    <ScrollView style={{ padding: 10 }}>
      <Image
        source={{ uri: "https://image.tmdb.org/t/p/w500" + movie.poster_path }}
        style={{ height: 300, borderRadius: 10 }}
      />
      <Text style={{ fontSize: 22, fontWeight: "bold", marginTop: 10 }}>
        {movie.title}
      </Text>
      <Text style={{ marginTop: 10 }}>{movie.overview}</Text>
    </ScrollView>
  );
}