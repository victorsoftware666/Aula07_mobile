import { StyleSheet, Text, View, TextInput, Image } from "react-native";
import styles from "../css/style";
import React from "react";

type buttonProps={
    children: React.ReactNode;
    texto: string;
}

export default function Button(props: buttonProps) {
    return(
        <View>
          <Text style={styles.botao}>{props.texto}</Text>
        </View>
    )
}