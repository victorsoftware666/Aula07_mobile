import { Text, View, TextInput } from "react-native";
import styles from "../css/style";

type propsFormField={
    placeholder: string;
    label: string;
    secure: boolean;
}

export default function FormField(props: propsFormField) {
    return(
        <View style={styles.inputs}>
            <Text>{props.label}</Text>
            <TextInput style={styles.input} placeholder={props.placeholder} secureTextEntry={props.secure}/>
        </View>
    )
}