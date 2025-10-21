// src/screens/MapScreen.js
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Button } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import axios from "axios";
const GOOGLE_API_KEY = "SUA_API_KEY_AQUI"; // cole sua chave aqui
export default function MapScreen({ navigation }) {
    const [location, setLocation] = useState(null);
    const [pedidos, setPedidos] = useState([]);
    const [ongs, setOngs] = useState([]);
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                alert("Permissão de localização negada");
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc.coords);
        })();
    }, []);
    useEffect(() => {
        const unsub = onSnapshot(collection(db, "pedidos"), (snapshot) => {
            const lista = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setPedidos(lista);
        });
        return () => unsub();
    }, []);
    useEffect(() => {
        if (!location) return;
        const fetchPlaces = async () => {
            try {
                const radius = 5000; // 5 km
                const keywords = ["igreja", "ong", "centro comunitário"];
                let results = [];
                for (let term of keywords) {
                    const response = await axios.get(
                        `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
                        {
                            params: {
                                location: `${location.latitude},${location.longitude}`,
                                radius,
                                keyword: term,
                                key: GOOGLE_API_KEY,
                            },
                        }
                    );
                    results.push(...response.data.results);
                }
                const unique = [];
                const seen = new Set();
                for (let place of results) {
                    if (!seen.has(place.place_id)) {
                        seen.add(place.place_id);
                        unique.push(place);
                    }
                }
                setOngs(unique);
            } catch (error) {
                console.error("Erro ao buscar ONGs:", error);
            }
        };
        fetchPlaces();
    }, [location]);
    if (!location) return <ActivityIndicator size="large" />;
    return (
        <View style={{ flex: 1 }}>
            <MapView
                style={{ flex: 1 }}
                initialRegion={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                }}
            >
                <Marker coordinate={location} title="Você está aqui" pinColor="blue" />
                {pedidos.map((p) => (
                    <Marker
                        key={p.id}
                        coordinate={{ latitude: p.latitude, longitude: p.longitude }}
                        title={p.title}
                        description={p.description}
                        pinColor="red"
                    />
                ))}
                {ongs.map((o) => (
                    <Marker
                        key={o.place_id}
                        coordinate={{
                            latitude: o.geometry.location.lat,
                            longitude: o.geometry.location.lng,
                        }}
                        title={o.name}
                        description={o.vicinity}
                        pinColor="gold"
                    />
                ))}
            </MapView>
            <View style={{ position: "absolute", bottom: 30, right: 20 }}>
                <Button title="Pedir Ajuda" onPress={() => navigation.navigate("AddHelp")} />
            </View>
        </View>
    );
}
