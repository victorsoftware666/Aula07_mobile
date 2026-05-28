import { View, Text } from "react-native";
import styles from "../css/style";
import { Link } from "expo-router";

type ButtonAreaProps = {
  text: string;
  href?: string;
};

export default function ButtonArea({ text, href = "" }: ButtonAreaProps) {
  return (
    <View>
      <Link href={href} style={styles.botao}>
        <Text>{text}</Text>
      </Link>
    </View>
  );
}