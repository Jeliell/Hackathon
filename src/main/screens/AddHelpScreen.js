// src/screens/AddHelpScreen.js
import React, { useState, useEffect } from "react";
import { View, TextInput, Button } from "react-native";
import * as Location from "expo-location";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
export default function AddHelpScreen({ navigation }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState(null);
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                alert("Permissão de localização negada!");
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc.coords);
        })();
    }, []);
    const handleAddHelp = async () => {
        if (!title || !description || !location) {
            alert("Preencha tudo e aguarde localização!");
            return;
        }
        try {
            await addDoc(collection(db, "pedidos"), {
                title,
                description,
                latitude: location.latitude,
                longitude: location.longitude,
                createdAt: new Date(),
            });
            alert("Pedido cadastrado!");
            navigation.goBack();
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar pedido!");
        }
    };
    return (
        <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
            <Text style={{ fontSize: 22, textAlign: "center", marginBottom: 20 }}>
                Novo Pedido de Ajuda
            </Text>
            <TextInput
                placeholder="Título"
                value={title}
                onChangeText={setTitle}
                style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
            />
            <TextInput
                placeholder="Descrição"
                value={description}
                onChangeText={setDescription}
                style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
            />
            <Button title="Enviar Pedido" onPress={handleAddHelp} />
        </View>
    );
}
