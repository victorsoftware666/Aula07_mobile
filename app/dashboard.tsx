import { View, Text, ScrollView } from "react-native";
import styles from "./css/style";
import HeaderImage from "./components/HeaderImage";
import CourseCard from "./components/CourseCard";
import ButtonArea from "./components/ButtonArea";

export default function DashBoard() {
  return (
    <ScrollView contentContainerStyle={styles.dashboardContainer}>
      <HeaderImage />

      <Text style={styles.titulo}>
        Bandas do usuário
      </Text>

      <CourseCard
        title="Avenged Sevenfold"
        describe="Gêneros: Metalcore, Heavy Metal"
        likes={6661}
        image={require("../assets/a7x.png")}
      />

      <CourseCard
        title="The Warning"
        describe="Gêneros: Hard Rock, Metal Alternativo"
        likes={23}
        image={require("../assets/thewarning.png")}
      />

      <CourseCard
        title="System Of A Down"
        describe="Gêneros: Nu Metal"
        likes={53}
        image={require("../assets/soad.png")}
      />

      <CourseCard
        title="Iron Maiden"
        describe="Gêneros: Heavy Metal"
        likes={28}
        image={require("../assets/ironmaiden.png")}
      />
      <ButtonArea text="Sair" href="/login" />
    </ScrollView>
  );
}