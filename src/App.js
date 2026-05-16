import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const API_KEY = '2e16dfe4da104b7ba8d152815241605'; // OpenWeatherMap API key

const WeatherDashboard = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState('London');
  const [searchInput, setSearchInput] = useState('');
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(['London', 'New York', 'Tokyo']);
  const [selectedFavorite, setSelectedFavorite] = useState('London');

  // Fetch weather data from WeatherAPI
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    try {
      const currentResponse = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=yes`
      );
      const forecastResponse = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${cityName}&days=5&aqi=yes`
      );

      if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error('City not found');
      }

      const currentData = await currentResponse.json();
      const forecastData = await forecastResponse.json();

      setCurrentWeather(currentData);
      setForecast(forecastData.forecast.forecastday);
      setCity(cityName);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchWeather('London');
  }, []);

  // Handle search
  const handleSearch = () => {
    if (searchInput.trim()) {
      fetchWeather(searchInput);
      setSearchInput('');
    }
  };

  // Handle favorite selection
  const handleFavorite = (favCity) => {
    setSelectedFavorite(favCity);
    fetchWeather(favCity);
  };

  // Add to favorites
  const addToFavorites = () => {
    if (!favorites.includes(city) && city) {
      setFavorites([...favorites, city]);
    }
  };

  if (loading && !currentWeather) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loaderText}>Fetching Weather Data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={60} color="#FF6B6B" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchWeather('London')}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const current = currentWeather?.current;
  const location = currentWeather?.location;

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E88E5" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌤️ Weather Dashboard</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search city..."
          placeholderTextColor="#999"
          value={searchInput}
          onChangeText={setSearchInput}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Ionicons name="search" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Current Weather */}
      {current && location && (
        <View style={styles.currentWeatherContainer}>
          <View style={styles.locationHeader}>
            <View>
              <Text style={styles.cityName}>
                {location.name}, {location.country}
              </Text>
              <Text style={styles.date}>
                {new Date(location.localtime).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={addToFavorites}
            >
              <Ionicons
                name={favorites.includes(city) ? 'star' : 'star-outline'}
                size={28}
                color={favorites.includes(city) ? '#FFD700' : '#fff'}
              />
            </TouchableOpacity>
          </View>

          {/* Temperature */}
          <View style={styles.temperatureSection}>
            <Image
              source={{ uri: `https:${current.condition.icon}` }}
              style={styles.weatherIcon}
            />
            <View style={styles.tempContainer}>
              <Text style={styles.temperature}>{Math.round(current.temp_c)}°C</Text>
              <Text style={styles.condition}>{current.condition.text}</Text>
            </View>
          </View>

          {/* Feels Like */}
          <Text style={styles.feelsLike}>
            Feels like {Math.round(current.feelslike_c)}°C
          </Text>

          {/* Weather Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
              <Ionicons name="water" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>Humidity</Text>
              <Text style={styles.detailValue}>{current.humidity}%</Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons name="wind" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>Wind Speed</Text>
              <Text style={styles.detailValue}>{Math.round(current.wind_kph)} km/h</Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons name="eye" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>Visibility</Text>
              <Text style={styles.detailValue}>{Math.round(current.vis_km)} km</Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons name="barometer" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>Pressure</Text>
              <Text style={styles.detailValue}>{current.pressure_mb} mb</Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons name="cloud" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>Cloud Cover</Text>
              <Text style={styles.detailValue}>{current.cloud}%</Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons name="partly-sunny" size={28} color="#1E88E5" />
              <Text style={styles.detailLabel}>UV Index</Text>
              <Text style={styles.detailValue}>{current.uv}</Text>
            </View>
          </View>

          {/* Air Quality */}
          {current.air_quality && (
            <View style={styles.airQualityContainer}>
              <Text style={styles.airQualityTitle}>🌍 Air Quality</Text>
              <View style={styles.aqiRow}>
                <View style={styles.aqiBox}>
                  <Text style={styles.aqiLabel}>AQI</Text>
                  <Text style={styles.aqiValue}>
                    {Math.round(current.air_quality['us-epa-index'])}
                  </Text>
                </View>
                <View style={styles.aqiBox}>
                  <Text style={styles.aqiLabel}>PM 2.5</Text>
                  <Text style={styles.aqiValue}>
                    {Math.round(current.air_quality.pm2_5)} μg/m³
                  </Text>
                </View>
                <View style={styles.aqiBox}>
                  <Text style={styles.aqiLabel}>PM 10</Text>
                  <Text style={styles.aqiValue}>
                    {Math.round(current.air_quality.pm10)} μg/m³
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Favorites */}
      {favorites.length > 0 && (
        <View style={styles.favoritesContainer}>
          <Text style={styles.favoritesTitle}>⭐ Favorite Cities</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {favorites.map((fav, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.favoriteCity,
                  selectedFavorite === fav && styles.favoriteCityActive,
                ]}
                onPress={() => handleFavorite(fav)}
              >
                <Text
                  style={[
                    styles.favoriteCityText,
                    selectedFavorite === fav && styles.favoriteCityTextActive,
                  ]}
                >
                  {fav}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* 5-Day Forecast */}
      {forecast.length > 0 && (
        <View style={styles.forecastContainer}>
          <Text style={styles.forecastTitle}>📅 5-Day Forecast</Text>
          {forecast.map((day, index) => (
            <View key={index} style={styles.forecastDay}>
              <View style={styles.forecastDayLeft}>
                <Text style={styles.forecastDate}>
                  {new Date(day.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </Text>
                <Image
                  source={{ uri: `https:${day.day.condition.icon}` }}
                  style={styles.forecastIcon}
                />
                <Text style={styles.forecastCondition}>
                  {day.day.condition.text}
                </Text>
              </View>

              <View style={styles.forecastDayRight}>
                <View style={styles.forecastTempBox}>
                  <Text style={styles.forecastMaxTemp}>
                    {Math.round(day.day.maxtemp_c)}°
                  </Text>
                  <Text style={styles.forecastMinTemp}>
                    {Math.round(day.day.mintemp_c)}°
                  </Text>
                </View>

                <View style={styles.forecastDetailsBox}>
                  <View style={styles.forecastDetailItem}>
                    <Ionicons name="water" size={16} color="#1E88E5" />
                    <Text style={styles.forecastDetailText}>
                      {day.day.avghumidity}%
                    </Text>
                  </View>
                  <View style={styles.forecastDetailItem}>
                    <Ionicons name="wind" size={16} color="#1E88E5" />
                    <Text style={styles.forecastDetailText}>
                      {Math.round(day.day.maxwind_kph)} km/h
                    </Text>
                  </View>
                  <View style={styles.forecastDetailItem}>
                    <Ionicons name="raindrop" size={16} color="#1E88E5" />
                    <Text style={styles.forecastDetailText}>
                      {Math.round(day.day.daily_chance_of_rain)}%
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          📍 Weather data powered by WeatherAPI.com
        </Text>
        <Text style={styles.footerSubtext}>Last updated: {new Date().toLocaleTimeString()}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  errorText: {
    fontSize: 18,
    color: '#FF6B6B',
    marginTop: 10,
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#1E88E5',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    backgroundColor: '#1E88E5',
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    margin: 15,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    fontSize: 14,
  },
  searchButton: {
    backgroundColor: '#1E88E5',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 8,
  },
  currentWeatherContainer: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  favoriteButton: {
    padding: 8,
  },
  temperatureSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  weatherIcon: {
    width: 100,
    height: 100,
    marginRight: 20,
  },
  tempContainer: {
    flex: 1,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1E88E5',
  },
  condition: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
  },
  feelsLike: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  detailBox: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  airQualityContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  airQualityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  aqiRow: {
    flexDirection: 'row',
    gap: 10,
  },
  aqiBox: {
    flex: 1,
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#1E88E5',
  },
  aqiLabel: {
    fontSize: 12,
    color: '#999',
  },
  aqiValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E88E5',
    marginTop: 4,
  },
  favoritesContainer: {
    marginHorizontal: 15,
    marginBottom: 20,
  },
  favoritesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  favoriteCity: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  favoriteCityActive: {
    backgroundColor: '#1E88E5',
    borderColor: '#1E88E5',
  },
  favoriteCityText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  favoriteCityTextActive: {
    color: '#fff',
  },
  forecastContainer: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    elevation: 3,
    marginBottom: 20,
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  forecastDay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  forecastDayLeft: {
    alignItems: 'center',
    width: '30%',
  },
  forecastDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  forecastIcon: {
    width: 40,
    height: 40,
    marginVertical: 5,
  },
  forecastCondition: {
    fontSize: 11,
    color: '#666',
    marginTop: 5,
  },
  forecastDayRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forecastTempBox: {
    alignItems: 'center',
    marginLeft: 15,
  },
  forecastMaxTemp: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E88E5',
  },
  forecastMinTemp: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  forecastDetailsBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 15,
  },
  forecastDetailItem: {
    alignItems: 'center',
  },
  forecastDetailText: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 15,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
  },
  footerSubtext: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
  },
});

export default WeatherDashboard;
