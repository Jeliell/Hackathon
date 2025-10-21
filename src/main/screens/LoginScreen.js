// src/screens/LoginScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebaseConfig";
export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigation.navigate("Mapa");
        } catch (err) {
            setError("Erro ao entrar. Verifique seus dados.");
        }
    };
    return (
        <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
            <Text style={{ fontSize: 22, textAlign: "center" }}>DoaAqui</Text>
            <TextInput
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 1, padding: 8, marginTop: 20 }}
            />
            <TextInput
                placeholder="Senha"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{ borderWidth: 1, padding: 8, marginTop: 10 }}
            />
            {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
            <Button title="Entrar" onPress={handleLogin} />
            <Button title="Registrar" onPress={() => navigation.navigate("Mapa")} />
        </View>
    );
}
